import { Hono } from 'npm:hono';
import { cors } from 'npm:hono/cors';
import { logger } from 'npm:hono/logger';
import { createClient } from 'npm:@supabase/supabase-js@2';
import * as kv from './kv_store.tsx';

const app = new Hono();

// Middleware
app.use('*', logger(console.log));
app.use('*', cors({
  origin: '*',
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowHeaders: ['Content-Type', 'Authorization'],
}));

// Initialize Supabase client
const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const supabase = createClient(supabaseUrl, supabaseServiceKey);

// Helper to verify user
async function verifyUser(authHeader: string | null) {
  if (!authHeader) {
    return { error: 'No authorization header', user: null };
  }
  
  const token = authHeader.split(' ')[1];
  if (!token) {
    return { error: 'Invalid authorization header', user: null };
  }
  
  const { data: { user }, error } = await supabase.auth.getUser(token);
  if (error || !user) {
    return { error: 'Unauthorized', user: null };
  }
  
  return { error: null, user };
}

// Auth Routes

// Sign up new user
app.post('/make-server-d3d9cf63/auth/signup', async (c) => {
  try {
    const body = await c.req.json();
    const { email, password, name } = body;
    
    if (!email || !password || !name) {
      return c.json({ error: 'Email, password, and name are required' }, 400);
    }
    
    // Create user with admin API
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true,
    });
    
    if (error) {
      console.log('Sign up error:', error);
      return c.json({ error: error.message }, 400);
    }
    
    // Initialize user profile in KV store
    await kv.set(`user:${data.user.id}`, {
      id: data.user.id,
      email,
      name,
      createdAt: new Date().toISOString(),
      profileComplete: false,
    });
    
    return c.json({ user: data.user });
  } catch (error) {
    console.log('Sign up error:', error);
    return c.json({ error: 'Failed to create user' }, 500);
  }
});

// Get current user profile
app.get('/make-server-d3d9cf63/auth/me', async (c) => {
  const { error, user } = await verifyUser(c.req.header('Authorization'));
  if (error || !user) {
    return c.json({ error: error || 'Unauthorized' }, 401);
  }
  
  try {
    const profile = await kv.get(`user:${user.id}`);
    return c.json({ user: profile || { id: user.id, email: user.email } });
  } catch (err) {
    console.log('Get user error:', err);
    return c.json({ error: 'Failed to get user profile' }, 500);
  }
});

// User Profile Routes

// Save/Update user preferences
app.post('/make-server-d3d9cf63/profile/preferences', async (c) => {
  const { error, user } = await verifyUser(c.req.header('Authorization'));
  if (error || !user) {
    return c.json({ error: error || 'Unauthorized' }, 401);
  }
  
  try {
    const preferences = await c.req.json();
    
    // Get existing user data
    const existingUser = await kv.get(`user:${user.id}`) || {};
    
    // Update user with preferences
    const updatedUser = {
      ...existingUser,
      id: user.id,
      preferences,
      profileComplete: true,
      updatedAt: new Date().toISOString(),
    };
    
    await kv.set(`user:${user.id}`, updatedUser);
    
    return c.json({ success: true, user: updatedUser });
  } catch (err) {
    console.log('Save preferences error:', err);
    return c.json({ error: 'Failed to save preferences' }, 500);
  }
});

// Update user profile
app.put('/make-server-d3d9cf63/profile', async (c) => {
  const { error, user } = await verifyUser(c.req.header('Authorization'));
  if (error || !user) {
    return c.json({ error: error || 'Unauthorized' }, 401);
  }
  
  try {
    const updates = await c.req.json();
    const existingUser = await kv.get(`user:${user.id}`) || {};
    
    const updatedUser = {
      ...existingUser,
      ...updates,
      id: user.id,
      updatedAt: new Date().toISOString(),
    };
    
    await kv.set(`user:${user.id}`, updatedUser);
    
    return c.json({ success: true, user: updatedUser });
  } catch (err) {
    console.log('Update profile error:', err);
    return c.json({ error: 'Failed to update profile' }, 500);
  }
});

// Match Routes

// Calculate compatibility score between two users
function calculateCompatibility(user1: any, user2: any): number {
  const p1 = user1.preferences || {};
  const p2 = user2.preferences || {};
  
  let score = 0;
  let totalWeight = 0;
  
  // Budget compatibility (weight: 15)
  if (p1.budgetMin && p1.budgetMax && p2.budgetMin && p2.budgetMax) {
    const overlap = Math.max(0, Math.min(p1.budgetMax, p2.budgetMax) - Math.max(p1.budgetMin, p2.budgetMin));
    const range = Math.max(p1.budgetMax - p1.budgetMin, p2.budgetMax - p2.budgetMin);
    if (range > 0) {
      score += (overlap / range) * 15;
    }
    totalWeight += 15;
  }
  
  // Lifestyle compatibility (weight: 20)
  if (p1.sleepSchedule && p2.sleepSchedule) {
    if (p1.sleepSchedule === p2.sleepSchedule) score += 7;
    totalWeight += 7;
  }
  
  if (p1.cleanliness && p2.cleanliness) {
    const cleanlinessMatch = {
      'Very tidy': { 'Very tidy': 1, 'Moderately tidy': 0.7, 'Relaxed': 0.3 },
      'Moderately tidy': { 'Very tidy': 0.7, 'Moderately tidy': 1, 'Relaxed': 0.7 },
      'Relaxed': { 'Very tidy': 0.3, 'Moderately tidy': 0.7, 'Relaxed': 1 },
    };
    score += (cleanlinessMatch[p1.cleanliness]?.[p2.cleanliness] || 0.5) * 8;
    totalWeight += 8;
  }
  
  if (p1.socialLevel && p2.socialLevel) {
    if (p1.socialLevel === p2.socialLevel) score += 5;
    totalWeight += 5;
  }
  
  // Shared interests (weight: 15)
  if (p1.interests && p2.interests) {
    const interests1 = new Set(p1.interests);
    const interests2 = new Set(p2.interests);
    const common = [...interests1].filter(i => interests2.has(i)).length;
    const total = new Set([...interests1, ...interests2]).size;
    if (total > 0) {
      score += (common / total) * 15;
    }
    totalWeight += 15;
  }
  
  // Smoking/pets/guests compatibility (weight: 15)
  if (p1.smoking && p2.smoking) {
    if ((p1.smoking === 'No' && p2.smoking === 'No') || 
        (p1.smoking === 'Yes' && p2.smoking === 'Yes')) {
      score += 5;
    } else if (p1.smoking === 'Outside only' || p2.smoking === 'Outside only') {
      score += 3;
    }
    totalWeight += 5;
  }
  
  if (p1.pets && p2.pets) {
    if (p1.pets === p2.pets) score += 5;
    totalWeight += 5;
  }
  
  if (p1.guests && p2.guests) {
    if (p1.guests === p2.guests) score += 5;
    else if ((p1.guests === 'Sometimes' || p2.guests === 'Sometimes')) score += 3;
    totalWeight += 5;
  }
  
  // Work/study compatibility (weight: 10)
  if (p1.occupation && p2.occupation) {
    if (p1.occupation === p2.occupation) score += 5;
    totalWeight += 5;
  }
  
  if (p1.workFromHome && p2.workFromHome) {
    if (p1.workFromHome === p2.workFromHome) score += 5;
    totalWeight += 5;
  }
  
  // Gender preference (weight: 10)
  if (p1.gender && p2.genderPreference) {
    if (p2.genderPreference === 'No preference' || p2.genderPreference === p1.gender) {
      score += 5;
    }
    totalWeight += 5;
  }
  if (p2.gender && p1.genderPreference) {
    if (p1.genderPreference === 'No preference' || p1.genderPreference === p2.gender) {
      score += 5;
    }
    totalWeight += 5;
  }
  
  // Age compatibility (weight: 10)
  if (p1.age && p2.age) {
    const ageDiff = Math.abs(p1.age - p2.age);
    if (ageDiff <= 3) score += 10;
    else if (ageDiff <= 5) score += 7;
    else if (ageDiff <= 8) score += 4;
    totalWeight += 10;
  }
  
  // Location match (weight: 5)
  if (p1.city && p2.city) {
    if (p1.city.toLowerCase() === p2.city.toLowerCase()) score += 5;
    totalWeight += 5;
  }
  
  // Normalize to 0-100
  return totalWeight > 0 ? Math.round((score / totalWeight) * 100) : 0;
}

// Get matches for current user
app.get('/make-server-d3d9cf63/matches', async (c) => {
  const { error, user } = await verifyUser(c.req.header('Authorization'));
  if (error || !user) {
    return c.json({ error: error || 'Unauthorized' }, 401);
  }
  
  try {
    // Get current user profile
    const currentUser = await kv.get(`user:${user.id}`);
    if (!currentUser || !currentUser.profileComplete) {
      return c.json({ matches: [] });
    }
    
    // Get all users
    const allUsers = await kv.getByPrefix('user:');
    
    // Calculate matches
    const matches = allUsers
      .filter(u => u.id !== user.id && u.profileComplete)
      .map(matchUser => ({
        ...matchUser,
        compatibilityScore: calculateCompatibility(currentUser, matchUser),
      }))
      .filter(m => m.compatibilityScore >= 50) // Only show matches above 50%
      .sort((a, b) => b.compatibilityScore - a.compatibilityScore);
    
    return c.json({ matches });
  } catch (err) {
    console.log('Get matches error:', err);
    return c.json({ error: 'Failed to get matches' }, 500);
  }
});

// Get specific user profile
app.get('/make-server-d3d9cf63/users/:userId', async (c) => {
  const { error, user } = await verifyUser(c.req.header('Authorization'));
  if (error || !user) {
    return c.json({ error: error || 'Unauthorized' }, 401);
  }
  
  try {
    const userId = c.req.param('userId');
    const userProfile = await kv.get(`user:${userId}`);
    
    if (!userProfile) {
      return c.json({ error: 'User not found' }, 404);
    }
    
    // Calculate compatibility if both users have completed profiles
    const currentUser = await kv.get(`user:${user.id}`);
    let compatibilityScore = 0;
    
    if (currentUser?.profileComplete && userProfile.profileComplete) {
      compatibilityScore = calculateCompatibility(currentUser, userProfile);
    }
    
    return c.json({ user: userProfile, compatibilityScore });
  } catch (err) {
    console.log('Get user error:', err);
    return c.json({ error: 'Failed to get user' }, 500);
  }
});

// Messaging Routes

// Send a message
app.post('/make-server-d3d9cf63/messages', async (c) => {
  const { error, user } = await verifyUser(c.req.header('Authorization'));
  if (error || !user) {
    return c.json({ error: error || 'Unauthorized' }, 401);
  }
  
  try {
    const { recipientId, text } = await c.req.json();
    
    if (!recipientId || !text) {
      return c.json({ error: 'Recipient and message text required' }, 400);
    }
    
    // Create conversation ID (sorted to ensure consistency)
    const conversationId = [user.id, recipientId].sort().join(':');
    
    const message = {
      id: crypto.randomUUID(),
      conversationId,
      senderId: user.id,
      recipientId,
      text,
      timestamp: new Date().toISOString(),
      read: false,
    };
    
    // Store message
    await kv.set(`message:${message.id}`, message);
    
    // Update conversation metadata
    const conversation = await kv.get(`conversation:${conversationId}`) || {
      id: conversationId,
      participants: [user.id, recipientId],
      createdAt: new Date().toISOString(),
    };
    
    conversation.lastMessage = message;
    conversation.updatedAt = new Date().toISOString();
    
    await kv.set(`conversation:${conversationId}`, conversation);
    
    return c.json({ message });
  } catch (err) {
    console.log('Send message error:', err);
    return c.json({ error: 'Failed to send message' }, 500);
  }
});

// Get conversation messages
app.get('/make-server-d3d9cf63/conversations/:userId/messages', async (c) => {
  const { error, user } = await verifyUser(c.req.header('Authorization'));
  if (error || !user) {
    return c.json({ error: error || 'Unauthorized' }, 401);
  }
  
  try {
    const otherUserId = c.req.param('userId');
    const conversationId = [user.id, otherUserId].sort().join(':');
    
    // Get all messages
    const allMessages = await kv.getByPrefix('message:');
    const messages = allMessages
      .filter(m => m.conversationId === conversationId)
      .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
    
    // Mark messages as read
    const unreadMessages = messages.filter(m => m.recipientId === user.id && !m.read);
    for (const msg of unreadMessages) {
      msg.read = true;
      await kv.set(`message:${msg.id}`, msg);
    }
    
    return c.json({ messages });
  } catch (err) {
    console.log('Get messages error:', err);
    return c.json({ error: 'Failed to get messages' }, 500);
  }
});

// Get all conversations for user
app.get('/make-server-d3d9cf63/conversations', async (c) => {
  const { error, user } = await verifyUser(c.req.header('Authorization'));
  if (error || !user) {
    return c.json({ error: error || 'Unauthorized' }, 401);
  }
  
  try {
    // Get all conversations
    const allConversations = await kv.getByPrefix('conversation:');
    const userConversations = allConversations
      .filter(conv => conv.participants.includes(user.id))
      .sort((a, b) => {
        const timeA = new Date(a.updatedAt || a.createdAt).getTime();
        const timeB = new Date(b.updatedAt || b.createdAt).getTime();
        return timeB - timeA;
      });
    
    // Get user details for each conversation
    const conversationsWithUsers = await Promise.all(
      userConversations.map(async (conv) => {
        const otherUserId = conv.participants.find(id => id !== user.id);
        const otherUser = await kv.get(`user:${otherUserId}`);
        
        // Count unread messages
        const allMessages = await kv.getByPrefix('message:');
        const unreadCount = allMessages.filter(
          m => m.conversationId === conv.id && 
               m.recipientId === user.id && 
               !m.read
        ).length;
        
        return {
          ...conv,
          otherUser,
          unreadCount,
        };
      })
    );
    
    return c.json({ conversations: conversationsWithUsers });
  } catch (err) {
    console.log('Get conversations error:', err);
    return c.json({ error: 'Failed to get conversations' }, 500);
  }
});

// Health check
app.get('/make-server-d3d9cf63/health', (c) => {
  return c.json({ status: 'ok', timestamp: new Date().toISOString() });
});

Deno.serve(app.fetch);
