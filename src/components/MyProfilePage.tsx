import React, { useEffect, useState } from 'react';
import { Card } from './hearth/Card';
import { Badge } from './hearth/Badge';
import { Chip } from './hearth/Chip';
import { Button } from './hearth/Button';
import { ProfilePhoto } from './hearth/ProfilePhoto';
import { ChevronLeft, Settings } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { projectId } from '../utils/supabase/info.tsx';
import { getProfileById } from '../data/sampleProfiles';

interface MyProfilePageProps {
  onBack: () => void;
  onEditPreferences: () => void;
  onChangePhoto: () => void;
  onSettings: () => void;
}

export function MyProfilePage({ onBack, onEditPreferences, onChangePhoto, onSettings }: MyProfilePageProps) {
  const { user, session } = useAuth();
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userPhoto, setUserPhoto] = useState<string | undefined>(undefined);
  
  // Guest mode fallback
  const isGuest = !user;
  const guestUser = {
    name: 'Guest User',
    email: 'guest@hearth.app',
    profileCompletion: 0,
    matchesFound: 100,
    preferences: {
      age: 25,
      occupation: 'Exploring',
      housingStatus: 'flexible',
      city: 'Not set',
    }
  };
  
  const currentUser = user || guestUser;
  
  useEffect(() => {
    loadMatches();
  }, [session]);
  
  const loadMatches = async () => {
    if (!session?.access_token) {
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
        setMatches(data.matches || []);
      }
    } catch (error) {
      console.error('Error loading matches:', error);
    } finally {
      setLoading(false);
    }
  };
  
  const prefs = currentUser?.preferences || {};
  const keyTraits = [];
  if (prefs.cleanliness) keyTraits.push(prefs.cleanliness);
  if (prefs.sleepSchedule) keyTraits.push(prefs.sleepSchedule);
  if (prefs.smoking === 'No') keyTraits.push('Non-smoker');
  if (prefs.workFromHome) keyTraits.push('Works from home');
  
  return (
    <div className="min-h-screen bg-[var(--background-cream)] pb-24">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-10 pt-12">
        <div className="max-w-md mx-auto px-6 py-4 flex items-center justify-between">
          <button 
            onClick={onBack}
            className="text-[var(--text-secondary)] hover:text-[var(--primary-terracotta)]"
          >
            <ChevronLeft size={24} />
          </button>
          <h2>My Profile</h2>
          <button 
            onClick={onSettings}
            className="text-[var(--text-secondary)] hover:text-[var(--primary-terracotta)]"
          >
            <Settings size={22} />
          </button>
        </div>
      </div>
      
      <div className="max-w-md mx-auto px-6 py-8">
        {/* Guest Mode Notice */}
        {isGuest && (
          <div className="mb-6 p-4 bg-[#FFF9F5] rounded-2xl border border-[var(--border)]">
            <p className="text-caption text-[var(--text-secondary)] text-center">
              <strong>👋 Browsing as Guest</strong><br />
              Sign up to create your profile, complete the questionnaire, and get personalized matches!
            </p>
          </div>
        )}
        
        {/* Profile Photo Section */}
        <div className="flex flex-col items-center mb-8">
          <ProfilePhoto 
            name={currentUser?.name || 'User'} 
            size="xlarge" 
            editable 
            onEdit={onChangePhoto}
          />
          <h2 className="mt-4 mb-1">{currentUser?.name}, {prefs.age || '?'}</h2>
          <p className="text-[var(--text-secondary)]">{prefs.occupation || 'Student'}</p>
          <p className="text-caption text-[var(--text-secondary)]">{currentUser?.email}</p>
        </div>
        
        {/* Profile Summary */}
        <Card className="mb-4">
          <h3 className="mb-4">Profile Summary</h3>
          
          <div className="space-y-3">
            <div>
              <p className="text-caption text-[var(--text-secondary)] mb-1">Housing Status</p>
              <Badge type={prefs.housingStatus || 'flexible'} />
            </div>
            
            <div>
              <p className="text-caption text-[var(--text-secondary)] mb-1">Location</p>
              <p>{prefs.city || 'Not set'} {prefs.neighborhood ? `- ${prefs.neighborhood}` : ''}</p>
            </div>
            
            <div>
              <p className="text-caption text-[var(--text-secondary)] mb-1">Budget</p>
              <p>
                {prefs.budgetMin && prefs.budgetMax 
                  ? `$${prefs.budgetMin} - $${prefs.budgetMax}/month`
                  : prefs.rentPerPerson 
                  ? `$${prefs.rentPerPerson}/month`
                  : 'Not set'}
              </p>
            </div>
            
            <div>
              <p className="text-caption text-[var(--text-secondary)] mb-2">Key Traits</p>
              <div className="flex flex-wrap gap-2">
                {keyTraits.map((trait) => (
                  <Chip key={trait} variant="outline">
                    {trait}
                  </Chip>
                ))}
              </div>
            </div>
          </div>
        </Card>
        
        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <Card padding="medium">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-3 rounded-full border-4 border-[var(--primary-terracotta)] flex items-center justify-center">
                <span className="text-xl text-[var(--primary-terracotta)]">{currentUser.profileCompletion}%</span>
              </div>
              <p className="text-caption text-[var(--text-secondary)]">Profile Completion</p>
            </div>
          </Card>
          
          <Card padding="medium">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-[var(--primary-terracotta)]/10 flex items-center justify-center">
                <span className="text-2xl text-[var(--primary-terracotta)]">{currentUser.matchesFound}</span>
              </div>
              <p className="text-caption text-[var(--text-secondary)]">Matches Found</p>
            </div>
          </Card>
        </div>
        
        {/* Action Buttons */}
        <div className="space-y-3">
          <Button variant="primary" size="large" onClick={onEditPreferences}>
            Edit Questionnaire
          </Button>
          
          <Button variant="secondary" size="large" onClick={onChangePhoto}>
            Change Photo
          </Button>
          
          <button 
            onClick={onSettings}
            className="w-full text-[var(--primary-terracotta)] hover:underline py-3"
          >
            Settings
          </button>
        </div>
        
        {/* Additional Info Cards */}
        <div className="mt-8 space-y-4">
          <Card>
            <h4 className="mb-2">About Hearth</h4>
            <p className="text-caption text-[var(--text-secondary)]">
              Hearth helps you find compatible flatmates through preference-based matching.
              Your profile is visible to other users looking for roommates.
            </p>
          </Card>
          
          <Card>
            <h4 className="mb-2">Privacy</h4>
            <p className="text-caption text-[var(--text-secondary)]">
              Your contact information is never shared. Only matched users can message you.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}