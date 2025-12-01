import React, { useState, useEffect } from 'react';
import { Card } from './hearth/Card';
import { Badge } from './hearth/Badge';
import { Chip } from './hearth/Chip';
import { ProfilePhoto } from './hearth/ProfilePhoto';
import { ProfileAvatar } from './ProfileAvatar';
import { Heart, Search, MessageCircle, User, SlidersHorizontal, ChevronLeft, LogIn } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { projectId } from '../utils/supabase/info.tsx';
import { getMatchesForProfile, UserProfile, SAMPLE_PROFILES } from '../data/sampleProfiles';
import { HearthLogo } from './HearthLogo';

interface Match {
  id: string;
  name: string;
  age?: number;
  email?: string;
  photo?: string;
  preferences?: any;
  compatibilityScore: number;
}

interface MatchesPageProps {
  onMatchClick: (matchId: string) => void;
  onMessageClick: (matchId: string) => void;
  onProfileClick: () => void;
  onFilterClick: () => void;
  onBackToLanding?: () => void;
  onNavigateToHousing?: () => void;
  onNavigateToSwipe?: () => void;
}

export function MatchesPage({ onMatchClick, onMessageClick, onProfileClick, onFilterClick, onBackToLanding, onNavigateToHousing, onNavigateToSwipe }: MatchesPageProps) {
  const { session, user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [unreadCount, setUnreadCount] = useState(0);
  
  useEffect(() => {
    loadMatches();
    loadUnreadCount();
  }, [session]);
  
  const loadMatches = async () => {
    // Always use sample data for now (backend not set up)
    const sampleMatches = getMatchesForProfile('user-1', 50);
    setMatches(sampleMatches.map(profile => ({
      id: profile.id,
      name: profile.name,
      age: profile.age,
      email: profile.program,
      photo: profile.photo,
      preferences: {
        housingStatus: profile.housingStatus,
        neighborhood: profile.neighborhood,
        budgetMin: profile.budget.min,
        budgetMax: profile.budget.max,
        traits: profile.traitHighlights
      },
      compatibilityScore: profile.compatibilityScore || 75
    })));
    setLoading(false);
    return;
    
    /* Backend implementation for production:
    if (!session?.access_token) {
      // Load sample profiles when not authenticated or as fallback
      const sampleMatches = getMatchesForProfile('user-1', 50);
      setMatches(sampleMatches.map(profile => ({
        id: profile.id,
        name: profile.name,
        age: profile.age,
        email: profile.program,
        photo: profile.photo,
        preferences: {
          housingStatus: profile.housingStatus,
          neighborhood: profile.neighborhood,
          budgetMin: profile.budget.min,
          budgetMax: profile.budget.max,
          traits: profile.traitHighlights
        },
        compatibilityScore: profile.compatibilityScore || 75
      })));
      setLoading(false);
      return;
    }
    
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-d3d9cf63/matches`,
        {
          headers: {
            'Authorization': `Bearer ${session.access_token}`,
            'Content-Type': 'application/json',
          },
        }
      );
      
      if (response.ok) {
        const data = await response.json();
        
        // If no real matches or prefer sample data, load sample profiles
        if (!data.matches || data.matches.length === 0) {
          const sampleMatches = getMatchesForProfile('user-1', 50);
          setMatches(sampleMatches.map(profile => ({
            id: profile.id,
            name: profile.name,
            age: profile.age,
            email: profile.program,
            photo: profile.photo,
            preferences: {
              housingStatus: profile.housingStatus,
              neighborhood: profile.neighborhood,
              budgetMin: profile.budget.min,
              budgetMax: profile.budget.max,
              traits: profile.traitHighlights
            },
            compatibilityScore: profile.compatibilityScore || 75
          })));
        } else {
          setMatches(data.matches || []);
        }
      } else {
        console.error('Failed to load matches:', await response.text());
        // Fallback to sample data on error
        const sampleMatches = getMatchesForProfile('user-1', 50);
        setMatches(sampleMatches.map(profile => ({
          id: profile.id,
          name: profile.name,
          age: profile.age,
          email: profile.program,
          photo: profile.photo,
          preferences: {
            housingStatus: profile.housingStatus,
            neighborhood: profile.neighborhood,
            budgetMin: profile.budget.min,
            budgetMax: profile.budget.max,
            traits: profile.traitHighlights
          },
          compatibilityScore: profile.compatibilityScore || 75
        })));
      }
    } catch (error) {
      console.error('Error loading matches:', error);
      // Fallback to sample data on error
      const sampleMatches = getMatchesForProfile('user-1', 50);
      setMatches(sampleMatches.map(profile => ({
        id: profile.id,
        name: profile.name,
        age: profile.age,
        email: profile.program,
        photo: profile.photo,
        preferences: {
          housingStatus: profile.housingStatus,
          neighborhood: profile.neighborhood,
          budgetMin: profile.budget.min,
          budgetMax: profile.budget.max,
          traits: profile.traitHighlights
        },
        compatibilityScore: profile.compatibilityScore || 75
      })));
    } finally {
      setLoading(false);
    }
    */
  };
  
  const loadUnreadCount = async () => {
    if (!session?.access_token) return;
    
    // Skip backend call if backend isn't configured yet
    // In production, this would fetch unread messages from the server
    // For now, set to 0
    setUnreadCount(0);
    return;
    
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
        const total = data.conversations?.reduce((sum: number, conv: any) => sum + (conv.unreadCount || 0), 0) || 0;
        setUnreadCount(total);
      }
    } catch (error) {
      console.error('Error loading unread count:', error);
    }
  };
  
  const getHousingStatus = (prefs: any): 'has-flat' | 'looking' | 'flexible' => {
    return prefs?.housingStatus || 'flexible';
  };
  
  const getLocation = (prefs: any): string => {
    if (prefs?.neighborhood) return prefs.neighborhood;
    if (prefs?.city) return prefs.city;
    return 'Location not set';
  };
  
  const getBudget = (prefs: any): string => {
    if (prefs?.rentPerPerson) return `$${prefs.rentPerPerson}/mo`;
    if (prefs?.budgetMin && prefs?.budgetMax) return `$${prefs.budgetMin}-${prefs.budgetMax}/mo`;
    return 'Budget not set';
  };
  
  const getTraits = (prefs: any): string[] => {
    const traits: string[] = [];
    if (prefs?.sleepSchedule) traits.push(prefs.sleepSchedule);
    if (prefs?.cleanliness) traits.push(prefs.cleanliness);
    if (prefs?.smoking === 'No') traits.push('Non-smoker');
    if (prefs?.pets === 'Yes') traits.push('Pet-friendly');
    return traits;
  };
  
  return (
    <div className="min-h-screen bg-[var(--background-cream)] pb-24">
      {/* Top Navigation Bar */}
      <div className="bg-white shadow-sm sticky top-0 z-10 pt-12">
        <div className="max-w-md mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Back button for guest users */}
            {!user && onBackToLanding && (
              <button 
                onClick={onBackToLanding}
                className="text-[var(--text-secondary)] hover:text-[var(--primary-terracotta)] transition-colors"
                aria-label="Back to landing"
              >
                <ChevronLeft size={24} />
              </button>
            )}
            <HearthLogo size={28} />
            <span className="font-bold text-lg">Hearth</span>
          </div>
          <div className="flex items-center gap-4">
            {!user && onBackToLanding && (
              <button 
                onClick={onBackToLanding}
                className="flex items-center gap-1.5 text-sm text-[var(--primary-terracotta)] hover:text-[var(--primary-terracotta)]/80 transition-colors"
              >
                <LogIn size={18} />
                <span>Sign In</span>
              </button>
            )}
            {user && (
              <>
                <button className="text-[var(--text-secondary)] hover:text-[var(--primary-terracotta)]">
                  <Search size={22} />
                </button>
                <button 
                  onClick={onMessageClick.bind(null, '')}
                  className="text-[var(--text-secondary)] hover:text-[var(--primary-terracotta)] relative"
                >
                  <MessageCircle size={22} />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-[var(--primary-terracotta)] text-white rounded-full flex items-center justify-center text-[10px]">
                      {unreadCount}
                    </span>
                  )}
                </button>
                <button 
                  onClick={onProfileClick}
                  className="text-[var(--text-secondary)] hover:text-[var(--primary-terracotta)]"
                >
                  <User size={22} />
                </button>
              </>
            )}
          </div>
        </div>
      </div>
      
      {/* Filter Bar */}
      <div className="bg-white border-b border-[var(--border)]">
        <div className="max-w-md mx-auto px-6 py-3">
          <button
            onClick={onFilterClick}
            className="flex items-center gap-2 text-[var(--text-primary)] hover:text-[var(--primary-terracotta)]"
          >
            <SlidersHorizontal size={18} />
            <span className="text-sm">Filters</span>
          </button>
        </div>
      </div>
      
      {/* Quick Actions */}
      {(onNavigateToHousing || onNavigateToSwipe) && (
        <div className="bg-[var(--background-cream)] border-b border-[var(--border-light)]">
          <div className="max-w-md mx-auto px-6 py-4">
            <div className="flex gap-3">
              {onNavigateToSwipe && (
                <button
                  onClick={onNavigateToSwipe}
                  className="flex-1 bg-gradient-to-r from-[var(--primary-terracotta)] to-[#E88B6F] text-white px-4 py-3 rounded-xl font-semibold shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Heart size={20} className="fill-white" />
                  <span>Start Swiping</span>
                </button>
              )}
              {onNavigateToHousing && (
                <button
                  onClick={onNavigateToHousing}
                  className="flex-1 bg-white text-[var(--primary-terracotta)] px-4 py-3 rounded-xl font-semibold border-2 border-[var(--primary-terracotta)] hover:bg-[var(--primary-terracotta)]/5 transition-all flex items-center justify-center gap-2"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M9 22V12H15V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span>Browse Housing</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
      
      {/* Matches List */}
      <div className="max-w-md mx-auto px-6 py-6 space-y-4">
        {loading ? (
          <div className="text-center">Loading...</div>
        ) : (
          matches.map((match) => (
            <Card 
              key={match.id} 
              padding="none"
              onClick={() => onMatchClick(match.id)}
            >
              <div className="flex gap-4 p-4">
                {/* Profile Photo */}
                <div className="flex-shrink-0">
                  <ProfilePhoto name={match.name} size="large" src={match.photo} />
                </div>
                
                {/* Match Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-1">
                    <div>
                      <h3 className="mb-0.5">{match.name}, {match.age}</h3>
                      <p className="text-caption text-[var(--text-secondary)]">{match.email}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl mb-0">{match.compatibilityScore}%</div>
                      <p className="text-caption text-[var(--text-secondary)]">Match</p>
                    </div>
                  </div>
                  
                  <div className="mb-3">
                    <Badge type={getHousingStatus(match.preferences)} className="mb-2" />
                    <p className="text-caption text-[var(--text-secondary)]">
                      {getLocation(match.preferences)} • {getBudget(match.preferences)}
                    </p>
                  </div>
                  
                  <div className="flex flex-wrap gap-1.5">
                    {getTraits(match.preferences).slice(0, 3).map((trait, index) => (
                      <Chip key={index} variant="default">
                        {trait}
                      </Chip>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}