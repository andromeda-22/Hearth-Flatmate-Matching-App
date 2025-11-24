import React, { createContext, useContext, useState, useEffect } from 'react';
import { getSupabaseClient } from '../utils/supabase/client';
import { projectId, publicAnonKey } from '../utils/supabase/info.tsx';

interface User {
  id: string;
  email: string;
  name?: string;
  preferences?: any;
  profileComplete?: boolean;
}

interface AuthContextType {
  user: User | null;
  session: any;
  loading: boolean;
  signUp: (email: string, password: string, name: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Use singleton Supabase client
  const supabase = getSupabaseClient();

  // Fetch user profile from server
  const fetchUserProfile = async (accessToken: string) => {
    // Skip backend call if backend isn't configured yet
    // In production, this would fetch from the server
    return;
    
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-d3d9cf63/auth/me`,
        {
          headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
        }
      );

      if (response.ok) {
        const data = await response.json();
        setUser(data.user);
      } else {
        console.error('Failed to fetch user profile:', await response.text());
      }
    } catch (error) {
      console.error('Error fetching user profile:', error);
    }
  };

  // Check for existing session on mount
  useEffect(() => {
    const initAuth = async () => {
      try {
        // Check for mock session in localStorage first
        const storedUser = localStorage.getItem('hearth_current_user');
        if (storedUser) {
          const parsedUser = JSON.parse(storedUser);
          setUser(parsedUser);
          setSession({ access_token: 'mock-token-' + parsedUser.id });
          setLoading(false);
          return;
        }
        
        const { data: { session: existingSession } } = await supabase.auth.getSession();
        
        if (existingSession?.access_token) {
          setSession(existingSession);
          await fetchUserProfile(existingSession.access_token);
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
      } finally {
        setLoading(false);
      }
    };

    initAuth();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, newSession) => {
        console.log('Auth state changed:', event);
        setSession(newSession);
        
        if (newSession?.access_token) {
          await fetchUserProfile(newSession.access_token);
        } else {
          setUser(null);
        }
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const signUp = async (email: string, password: string, name: string) => {
    try {
      // Mock authentication for demo purposes
      // In production, this would use real Supabase auth
      
      // Check if user already exists in localStorage
      const existingUsers = JSON.parse(localStorage.getItem('hearth_users') || '[]');
      const userExists = existingUsers.some((u: any) => u.email === email);
      
      if (userExists) {
        throw new Error('A user with this email address has already been registered');
      }
      
      // Create new user in localStorage
      const newUser = {
        id: `user-${Date.now()}`,
        email,
        name,
        profileComplete: false,
        createdAt: new Date().toISOString()
      };
      
      existingUsers.push(newUser);
      localStorage.setItem('hearth_users', JSON.stringify(existingUsers));
      localStorage.setItem('hearth_current_user', JSON.stringify(newUser));
      localStorage.setItem('hearth_password_' + email, password); // Store password (demo only!)
      
      // Set user state
      setUser(newUser);
      setSession({ access_token: 'mock-token-' + newUser.id });
      
    } catch (error: any) {
      console.error('Sign up error:', error);
      throw error;
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      // Mock authentication for demo purposes
      // In production, this would use real Supabase auth
      
      const existingUsers = JSON.parse(localStorage.getItem('hearth_users') || '[]');
      const user = existingUsers.find((u: any) => u.email === email);
      
      if (!user) {
        throw new Error('Invalid login credentials');
      }
      
      const storedPassword = localStorage.getItem('hearth_password_' + email);
      if (storedPassword !== password) {
        throw new Error('Invalid login credentials');
      }
      
      // Set user state
      localStorage.setItem('hearth_current_user', JSON.stringify(user));
      setUser(user);
      setSession({ access_token: 'mock-token-' + user.id });
      
    } catch (error: any) {
      console.error('Sign in error:', error);
      throw error;
    }
  };

  const signOut = async () => {
    try {
      // Clear localStorage
      localStorage.removeItem('hearth_current_user');
      
      await supabase.auth.signOut();
      setUser(null);
      setSession(null);
    } catch (error) {
      console.error('Sign out error:', error);
      throw error;
    }
  };

  const refreshUser = async () => {
    if (session?.access_token) {
      await fetchUserProfile(session.access_token);
    }
  };

  const value = {
    user,
    session,
    loading,
    signUp,
    signIn,
    signOut,
    refreshUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}