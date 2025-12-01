import React, { useState, useEffect, useRef } from 'react';
import { Card } from './hearth/Card';
import { ProfilePhoto } from './hearth/ProfilePhoto';
import { ChevronLeft, Send, Search, Edit3 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { projectId } from '../utils/supabase/info.tsx';
import { getProfileById, SAMPLE_PROFILES } from '../data/sampleProfiles';

interface Conversation {
  id: string;
  otherUser: any;
  lastMessage?: any;
  unreadCount: number;
  updatedAt?: string;
}

interface Message {
  id: string;
  senderId: string;
  recipientId: string;
  text: string;
  timestamp: string;
}

interface MessagingPageProps {
  conversationId?: string;
  onBack: () => void;
  onConversationClick: (id: string) => void;
  onViewProfile: (userId: string) => void;
}

export function MessagingPage({ conversationId, onBack, onConversationClick, onViewProfile }: MessagingPageProps) {
  const { session, user } = useAuth();
  const [newMessage, setNewMessage] = useState('');
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (conversationId) {
      loadMessages(conversationId);
      // Poll for new messages every 3 seconds
      const interval = setInterval(() => loadMessages(conversationId), 3000);
      return () => clearInterval(interval);
    } else {
      loadConversations();
    }
  }, [conversationId, session]);
  
  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  
  const loadConversations = async () => {
    // Skip backend call - using mock data for demo
    setConversations([]);
    setLoading(false);
    return;
    
    /* Backend implementation for production:
    if (!session?.access_token) {
      setLoading(false);
      return;
    }
    
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-d3d9cf63/conversations`,
        {
          headers: {
            'Authorization': `Bearer ${session.access_token}`,
            'Content-Type': 'application/json',
          },
        }
      );
      
      if (response.ok) {
        const data = await response.json();
        setConversations(data.conversations || []);
      } else {
        console.error('Failed to load conversations:', await response.text());
      }
    } catch (error) {
      console.error('Error loading conversations:', error);
    } finally {
      setLoading(false);
    }
    */
  };
  
  const loadMessages = async (userId: string) => {
    // Skip backend call - using mock data for demo
    setMessages([]);
    setLoading(false);
    return;
    
    /* Backend implementation for production:
    if (!session?.access_token) return;
    
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-d3d9cf63/conversations/${userId}/messages`,
        {
          headers: {
            'Authorization': `Bearer ${session.access_token}`,
            'Content-Type': 'application/json',
          },
        }
      );
      
      if (response.ok) {
        const data = await response.json();
        setMessages(data.messages || []);
      } else {
        console.error('Failed to load messages:', await response.text());
      }
    } catch (error) {
      console.error('Error loading messages:', error);
    } finally {
      setLoading(false);
    }
    */
  };
  
  const handleSendMessage = async () => {
    if (!newMessage.trim() || !conversationId) return;
    
    // For demo, just add message locally
    setSending(true);
    const mockMessage: Message = {
      id: `msg-${Date.now()}`,
      senderId: user?.id || 'current-user',
      recipientId: conversationId,
      text: newMessage,
      timestamp: new Date().toISOString()
    };
    setMessages([...messages, mockMessage]);
    setNewMessage('');
    scrollToBottom();
    setSending(false);
    return;
    
    /* Backend implementation for production:
    setSending(true);
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-d3d9cf63/messages`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${session.access_token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            recipientId: conversationId,
            text: newMessage,
          }),
        }
      );
      
      if (response.ok) {
        const data = await response.json();
        setMessages([...messages, data.message]);
        setNewMessage('');
        scrollToBottom();
      } else {
        console.error('Failed to send message:', await response.text());
        alert('Failed to send message');
      }
    } catch (error) {
      console.error('Error sending message:', error);
      alert('Failed to send message');
    } finally {
      setSending(false);
    }
    */
  };
  
  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return date.toLocaleDateString();
  };
  
  // If no conversation selected, show conversation list
  if (!conversationId) {
    return (
      <div className="min-h-screen bg-[var(--background-cream)]">
        {/* Header */}
        <div className="bg-white shadow-sm sticky top-0 z-10 pt-12">
          <div className="max-w-md mx-auto px-6 py-4 flex items-center justify-between">
            <h2>Messages</h2>
            <div className="flex gap-4">
              <button className="text-[var(--text-secondary)] hover:text-[var(--primary-terracotta)]">
                <Search size={22} />
              </button>
              <button className="text-[var(--text-secondary)] hover:text-[var(--primary-terracotta)]">
                <Edit3 size={22} />
              </button>
            </div>
          </div>
        </div>
        
        {/* Conversations List */}
        <div className="max-w-md mx-auto">
          {conversations.map((conversation) => (
            <div
              key={conversation.id}
              onClick={() => onConversationClick(conversation.id)}
              className="flex items-center gap-4 px-6 py-4 hover:bg-white/50 cursor-pointer border-b border-[var(--border)] transition-colors"
            >
              <ProfilePhoto name={conversation.otherUser.name} size="medium" />
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="mb-0">{conversation.otherUser.name}</h4>
                  <span className="text-caption text-[var(--text-secondary)]">
                    {conversation.updatedAt ? formatTimestamp(conversation.updatedAt) : ''}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-[var(--text-secondary)] truncate">
                    {conversation.lastMessage?.text}
                  </p>
                  {conversation.unreadCount > 0 && (
                    <span className="ml-2 w-5 h-5 bg-[var(--primary-terracotta)] text-white rounded-full flex items-center justify-center text-[10px] flex-shrink-0">
                      {conversation.unreadCount}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  
  // Individual chat view
  const currentConversation = conversations.find(c => c.id === conversationId);
  // If no conversation found but we have a conversationId (e.g., from housing listing contact),
  // get the user profile directly
  const otherUser = currentConversation?.otherUser || (conversationId ? getProfileById(conversationId) : null);
  
  return (
    <div className="h-screen bg-[var(--background-cream)] flex flex-col">
      {/* Chat Header */}
      <div className="bg-white shadow-sm pt-12">
        <div className="max-w-md mx-auto px-6 py-4 flex items-center gap-4">
          <button onClick={onBack} className="text-[var(--text-secondary)] hover:text-[var(--primary-terracotta)]">
            <ChevronLeft size={24} />
          </button>
          
          <div 
            className="flex-1 flex items-center gap-3 cursor-pointer"
            onClick={() => onViewProfile(otherUser?.id || '')}
          >
            <ProfilePhoto name={otherUser?.name || ''} size="small" />
            <div>
              <h4 className="mb-0">{otherUser?.name || 'Unknown'}</h4>
              <button className="text-caption text-[var(--primary-terracotta)] hover:underline">
                View Profile
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Icebreaker Suggestion (dismissible) */}
      <div className="max-w-md mx-auto w-full px-6 py-3">
        <Card padding="small" className="bg-[var(--primary-terracotta)]/5 border border-[var(--primary-terracotta)]/20">
          <div className="flex items-start gap-2">
            <span className="text-lg">💡</span>
            <div className="flex-1">
              <p className="text-caption text-[var(--text-primary)]">
                You're both early birds! Try asking about morning routines.
              </p>
            </div>
          </div>
        </Card>
      </div>
      
      {/* Messages */}
      <div className="flex-1 overflow-y-auto max-w-md mx-auto w-full px-6 py-4">
        <div className="space-y-4">
          {messages.map((message) => {
            const isMine = message.senderId === user?.id;
            return (
              <div
                key={message.id}
                className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[75%] ${isMine ? 'order-2' : 'order-1'}`}>
                  <div
                    className={`px-4 py-3 rounded-2xl ${
                      isMine
                        ? 'bg-[var(--primary-terracotta)] text-white'
                        : 'bg-white text-[var(--text-primary)] shadow-sm'
                    }`}
                  >
                    <p className="text-sm">{message.text}</p>
                  </div>
                  <p className={`text-caption text-[var(--text-secondary)] mt-1 px-2 ${
                    isMine ? 'text-right' : 'text-left'
                  }`}>
                    {formatTimestamp(message.timestamp)}
                  </p>
                </div>
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>
      </div>
      
      {/* Message Input */}
      <div className="bg-white border-t border-[var(--border)] shadow-lg">
        <div className="max-w-md mx-auto px-6 py-4 flex items-center gap-3">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                handleSendMessage();
              }
            }}
            placeholder="Type a message..."
            className="flex-1 h-12 px-4 bg-[var(--background-cream)] border border-[var(--border)] rounded-3xl
              focus:outline-none focus:border-[var(--primary-terracotta)] focus:ring-2 focus:ring-[var(--primary-terracotta)]/20"
          />
          <button
            onClick={handleSendMessage}
            disabled={!newMessage.trim() || sending}
            className="w-12 h-12 bg-[var(--primary-terracotta)] text-white rounded-full flex items-center justify-center
              hover:bg-[var(--secondary-clay)] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}