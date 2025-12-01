import React, { useState, useEffect } from 'react';
import { Card } from './hearth/Card';
import { Badge } from './hearth/Badge';
import { Chip } from './hearth/Chip';
import { Button } from './hearth/Button';
import { ProfilePhoto } from './hearth/ProfilePhoto';
import { ProfileAvatar } from './ProfileAvatar';
import { VerificationBadges } from './VerificationBadges';
import { ReportModal } from './ReportModal';
import { ChevronLeft, MoreVertical, ChevronDown, ChevronUp, Flag, Ban } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { projectId } from '../utils/supabase/info.tsx';
import { calculateMatchBreakdown, calculateOverallCompatibility, getCompatibilityLabel } from '../utils/matchCalculator.tsx';
import { getProfileById, calculateCompatibility } from '../data/sampleProfiles';
import { blockUser, isUserBlocked } from '../utils/safetyUtils';
import { toast } from 'sonner';

interface MatchDetailPageProps {
  matchId: string;
  onBack: () => void;
  onSendMessage: (matchId: string) => void;
}

export function MatchDetailPage({ matchId, onBack, onSendMessage }: MatchDetailPageProps) {
  const { session, user } = useAuth();
  const [expandedSections, setExpandedSections] = useState<string[]>([]);
  const [match, setMatch] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [compatibilityScore, setCompatibilityScore] = useState(0);
  const [breakdown, setBreakdown] = useState<any>(null);
  const [showMenu, setShowMenu] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [showBlockConfirm, setShowBlockConfirm] = useState(false);
  const [blocked, setBlocked] = useState(false);
  
  useEffect(() => {
    loadMatchDetails();
    setBlocked(isUserBlocked(matchId));
  }, [matchId, session]);
  
  const handleBlock = () => {
    try {
      blockUser(matchId, 'Blocked from match detail');
      setBlocked(true);
      setShowBlockConfirm(false);
      setShowMenu(false);
      toast.success(`${match.name} has been blocked`);
      // Optionally go back
      setTimeout(() => onBack(), 1500);
    } catch (error) {
      console.error('Error blocking user:', error);
      toast.error('Failed to block user');
    }
  };
  
  const loadMatchDetails = async () => {
    // Try to load from sample profiles first if no session or if matchId starts with 'user-'
    if (!session?.access_token || matchId.startsWith('user-')) {
      const sampleProfile = getProfileById(matchId);
      if (sampleProfile) {
        // Convert sample profile to match format
        const userProfile = getProfileById('user-1'); // Demo user
        const compat = userProfile ? calculateCompatibility(userProfile, sampleProfile) : { score: 75, reasons: [] };
        
        setMatch({
          id: sampleProfile.id,
          name: sampleProfile.name,
          age: sampleProfile.age,
          pronouns: sampleProfile.pronouns,
          program: sampleProfile.program,
          university: sampleProfile.university,
          gradYear: sampleProfile.graduationYear,
          housingStatus: sampleProfile.housingStatus,
          location: sampleProfile.neighborhood,
          photo: sampleProfile.photo,
          emailVerified: sampleProfile.emailVerified,
          photoVerified: sampleProfile.photoVerified,
          compatibility: compat.score,
          compatibilityBreakdown: [
            { category: 'Lifestyle', score: 85, note: sampleProfile.traitHighlights[0] || 'Similar daily routines' },
            { category: 'Budget', score: compat.score, note: `$${sampleProfile.budget.min}-${sampleProfile.budget.max}/mo budget` },
            { category: 'Social', score: sampleProfile.socialEnergy * 20, note: sampleProfile.socialEnergy >= 4 ? 'Both social' : sampleProfile.socialEnergy <= 2 ? 'Both prefer quiet' : 'Balanced' },
            { category: 'Schedule', score: 90, note: sampleProfile.schedule === 'early-bird' ? 'Early risers' : sampleProfile.schedule === 'night-owl' ? 'Night owls' : 'Regular schedules' }
          ],
          address: sampleProfile.neighborhood,
          rent: sampleProfile.budget.max,
          availableRooms: sampleProfile.housingStatus === 'has-flat' ? '1' : 'N/A',
          moveInDate: 'Flexible',
          leaseLength: '12 months',
          preferences: {
            lifestyle: {
              tidiness: sampleProfile.cleanliness,
              cleanFrequency: sampleProfile.cleanliness >= 4 ? 'Weekly' : 'Bi-weekly',
              sleepSchedule: sampleProfile.schedule === 'early-bird' ? 'Before 11pm' : sampleProfile.schedule === 'night-owl' ? 'After 12am' : '11pm-12am'
            },
            social: {
              socialEnergy: sampleProfile.socialEnergy,
              roommateHangout: sampleProfile.socialEnergy >= 4 ? 'Often' : sampleProfile.socialEnergy <= 2 ? 'Rarely' : 'Sometimes',
              hostingFrequency: sampleProfile.hostingFrequency
            },
            kitchen: {
              cookingFrequency: sampleProfile.cookingFrequency,
              dietaryPreferences: [sampleProfile.diet],
              sharedMeals: sampleProfile.cookingFrequency === 'Almost daily' ? 'Sometimes' : 'Rarely'
            },
            pets: {
              hasPets: sampleProfile.pets.includes('Have pet'),
              okWithPets: sampleProfile.pets !== 'Allergic' && sampleProfile.pets !== 'No pets, not interested'
            }
          }
        });
        setCompatibilityScore(compat.score);
        setLoading(false);
        return;
      }
      setLoading(false);
      return;
    }
    
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-d3d9cf63/users/${matchId}`,
        {
          headers: {
            'Authorization': `Bearer ${session.access_token}`,
            'Content-Type': 'application/json',
          },
        }
      );
      
      if (response.ok) {
        const data = await response.json();
        setMatch(data.user);
        setCompatibilityScore(data.compatibilityScore);
        
        // Calculate detailed breakdown
        if (user && data.user) {
          const breakdown = calculateMatchBreakdown(user, data.user);
          setBreakdown(breakdown);
        }
      } else {
        console.error('Failed to load match details:', await response.text());
        // Try sample data as fallback
        const sampleProfile = getProfileById(matchId);
        if (sampleProfile) {
          const userProfile = getProfileById('user-1');
          const compat = userProfile ? calculateCompatibility(userProfile, sampleProfile) : { score: 75, reasons: [] };
          
          setMatch({
            id: sampleProfile.id,
            name: sampleProfile.name,
            age: sampleProfile.age,
            pronouns: sampleProfile.pronouns,
            program: sampleProfile.program,
            university: sampleProfile.university,
            gradYear: sampleProfile.graduationYear,
            housingStatus: sampleProfile.housingStatus,
            location: sampleProfile.neighborhood,
            photo: sampleProfile.photo,
            emailVerified: sampleProfile.emailVerified,
            photoVerified: sampleProfile.photoVerified,
            compatibility: compat.score,
            compatibilityBreakdown: [
              { category: 'Lifestyle', score: 85, note: sampleProfile.traitHighlights[0] || 'Similar daily routines' },
              { category: 'Budget', score: compat.score, note: `$${sampleProfile.budget.min}-${sampleProfile.budget.max}/mo budget` },
              { category: 'Social', score: sampleProfile.socialEnergy * 20, note: sampleProfile.socialEnergy >= 4 ? 'Both social' : sampleProfile.socialEnergy <= 2 ? 'Both prefer quiet' : 'Balanced' },
              { category: 'Schedule', score: 90, note: sampleProfile.schedule === 'early-bird' ? 'Early risers' : sampleProfile.schedule === 'night-owl' ? 'Night owls' : 'Regular schedules' }
            ],
            address: sampleProfile.neighborhood,
            rent: sampleProfile.budget.max,
            availableRooms: sampleProfile.housingStatus === 'has-flat' ? '1' : 'N/A',
            moveInDate: 'Flexible',
            leaseLength: '12 months',
            preferences: {
              lifestyle: {
                tidiness: sampleProfile.cleanliness,
                cleanFrequency: sampleProfile.cleanliness >= 4 ? 'Weekly' : 'Bi-weekly',
                sleepSchedule: sampleProfile.schedule === 'early-bird' ? 'Before 11pm' : sampleProfile.schedule === 'night-owl' ? 'After 12am' : '11pm-12am'
              },
              social: {
                socialEnergy: sampleProfile.socialEnergy,
                roommateHangout: sampleProfile.socialEnergy >= 4 ? 'Often' : sampleProfile.socialEnergy <= 2 ? 'Rarely' : 'Sometimes',
                hostingFrequency: sampleProfile.hostingFrequency
              },
              kitchen: {
                cookingFrequency: sampleProfile.cookingFrequency,
                dietaryPreferences: [sampleProfile.diet],
                sharedMeals: sampleProfile.cookingFrequency === 'Almost daily' ? 'Sometimes' : 'Rarely'
              },
              pets: {
                hasPets: sampleProfile.pets.includes('Have pet'),
                okWithPets: sampleProfile.pets !== 'Allergic' && sampleProfile.pets !== 'No pets, not interested'
              }
            }
          });
          setCompatibilityScore(compat.score);
        }
      }
    } catch (error) {
      console.error('Error loading match details:', error);
      // Try sample data as fallback
      const sampleProfile = getProfileById(matchId);
      if (sampleProfile) {
        const userProfile = getProfileById('user-1');
        const compat = userProfile ? calculateCompatibility(userProfile, sampleProfile) : { score: 75, reasons: [] };
        
        setMatch({
          id: sampleProfile.id,
          name: sampleProfile.name,
          age: sampleProfile.age,
          pronouns: sampleProfile.pronouns,
          program: sampleProfile.program,
          university: sampleProfile.university,
          gradYear: sampleProfile.graduationYear,
          housingStatus: sampleProfile.housingStatus,
          location: sampleProfile.neighborhood,
          photo: sampleProfile.photo,
          emailVerified: sampleProfile.emailVerified,
          photoVerified: sampleProfile.photoVerified,
          compatibility: compat.score,
          compatibilityBreakdown: [
            { category: 'Lifestyle', score: 85, note: sampleProfile.traitHighlights[0] || 'Similar daily routines' },
            { category: 'Budget', score: compat.score, note: `$${sampleProfile.budget.min}-${sampleProfile.budget.max}/mo budget` },
            { category: 'Social', score: sampleProfile.socialEnergy * 20, note: sampleProfile.socialEnergy >= 4 ? 'Both social' : sampleProfile.socialEnergy <= 2 ? 'Both prefer quiet' : 'Balanced' },
            { category: 'Schedule', score: 90, note: sampleProfile.schedule === 'early-bird' ? 'Early risers' : sampleProfile.schedule === 'night-owl' ? 'Night owls' : 'Regular schedules' }
          ],
          address: sampleProfile.neighborhood,
          rent: sampleProfile.budget.max,
          availableRooms: sampleProfile.housingStatus === 'has-flat' ? '1' : 'N/A',
          moveInDate: 'Flexible',
          leaseLength: '12 months',
          preferences: {
            lifestyle: {
              tidiness: sampleProfile.cleanliness,
              cleanFrequency: sampleProfile.cleanliness >= 4 ? 'Weekly' : 'Bi-weekly',
              sleepSchedule: sampleProfile.schedule === 'early-bird' ? 'Before 11pm' : sampleProfile.schedule === 'night-owl' ? 'After 12am' : '11pm-12am'
            },
            social: {
              socialEnergy: sampleProfile.socialEnergy,
              roommateHangout: sampleProfile.socialEnergy >= 4 ? 'Often' : sampleProfile.socialEnergy <= 2 ? 'Rarely' : 'Sometimes',
              hostingFrequency: sampleProfile.hostingFrequency
            },
            kitchen: {
              cookingFrequency: sampleProfile.cookingFrequency,
              dietaryPreferences: [sampleProfile.diet],
              sharedMeals: sampleProfile.cookingFrequency === 'Almost daily' ? 'Sometimes' : 'Rarely'
            },
            pets: {
              hasPets: sampleProfile.pets.includes('Have pet'),
              okWithPets: sampleProfile.pets !== 'Allergic' && sampleProfile.pets !== 'No pets, not interested'
            }
          }
        });
        setCompatibilityScore(compat.score);
      }
    } finally {
      setLoading(false);
    }
  };
  
  const toggleSection = (section: string) => {
    if (expandedSections.includes(section)) {
      setExpandedSections(expandedSections.filter(s => s !== section));
    } else {
      setExpandedSections([...expandedSections, section]);
    }
  };
  
  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--background-cream)] flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }
  
  if (!match) {
    return (
      <div className="min-h-screen bg-[var(--background-cream)] flex items-center justify-center">
        <p>Match not found</p>
      </div>
    );
  }
  
  const prefs = match.preferences || {};
  const getSharedTraits = () => {
    const traits: string[] = [];
    if (prefs.smoking === 'No') traits.push('Non-smoker');
    if (prefs.diet) traits.push(prefs.diet);
    if (prefs.quietHours) traits.push('Quiet hours');
    if (prefs.gym) traits.push('Gym enthusiast');
    return traits;
  };
  
  return (
    <div className="min-h-screen bg-[var(--background-cream)] pb-24">
      {/* Hero Section with Profile Photo */}
      <div className="relative">
        <div className="h-80 bg-gradient-to-b from-[var(--primary-terracotta)]/20 to-[var(--background-cream)] flex items-end justify-center pb-12">
          <ProfilePhoto name={match.name} size="xlarge" src={match.photo} />
        </div>
        
        {/* Floating Buttons */}
        <button
          onClick={onBack}
          className="absolute top-14 left-6 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white"
        >
          <ChevronLeft size={20} />
        </button>
        
        <button
          onClick={() => setShowMenu(!showMenu)}
          className="absolute top-14 right-6 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white"
        >
          <MoreVertical size={20} />
        </button>
        
        {showMenu && (
          <div className="absolute top-24 right-6 w-40 bg-white border border-[var(--border)] shadow-lg rounded-md z-50">
            <button
              onClick={() => setShowReportModal(true)}
              className="w-full px-4 py-2 text-left text-[var(--text-primary)] hover:bg-gray-100"
            >
              <Flag size={16} className="inline-block mr-2" />
              Report
            </button>
            <button
              onClick={() => setShowBlockConfirm(true)}
              className="w-full px-4 py-2 text-left text-[var(--text-primary)] hover:bg-gray-100"
            >
              <Ban size={16} className="inline-block mr-2" />
              Block
            </button>
          </div>
        )}
        
        {showReportModal && (
          <ReportModal
            reportedUserId={matchId}
            reportedUserName={match.name}
            reportedByUserId={user?.id || 'user-1'}
            onClose={() => {
              setShowReportModal(false);
              setShowMenu(false);
            }}
            onReportSubmitted={() => {
              // Optional: handle post-report actions
            }}
          />
        )}
        
        {showBlockConfirm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-6">
            <Card className="max-w-sm w-full">
              <h3 className="mb-3">Block {match.name}?</h3>
              <p className="text-[var(--text-secondary)] mb-6">
                They won't be able to contact you or see your profile anymore. You can unblock them later in Settings.
              </p>
              
              <div className="flex gap-3">
                <Button
                  variant="secondary"
                  className="flex-1"
                  onClick={() => {
                    setShowBlockConfirm(false);
                    setShowMenu(false);
                  }}
                >
                  Cancel
                </Button>
                <Button
                  variant="primary"
                  className="flex-1"
                  onClick={handleBlock}
                >
                  Block
                </Button>
              </div>
            </Card>
          </div>
        )}
      </div>
      
      <div className="max-w-md mx-auto px-6 -mt-6">
        {/* Profile Info Card */}
        <Card className="mb-4">
          <div className="text-center mb-4">
            <h2 className="mb-1">{match.name}, {match.age}</h2>
            <p className="text-caption text-[var(--text-secondary)] mb-2">{match.pronouns}</p>
            
            {/* Verification Badges */}
            {(match.emailVerified || match.photoVerified) && (
              <div className="flex items-center justify-center mb-3">
                <VerificationBadges
                  emailVerified={match.emailVerified}
                  photoVerified={match.photoVerified}
                  size="md"
                  showLabels={true}
                />
              </div>
            )}
            
            <p className="text-[var(--text-secondary)]">
              {match.program} • {match.university}
            </p>
            <p className="text-caption text-[var(--text-secondary)]">
              Class of {match.gradYear}
            </p>
          </div>
          
          <div className="flex justify-center mb-4">
            <Badge type={match.housingStatus} />
          </div>
          
          <div className="text-center text-[var(--text-secondary)]">
            <p>{match.location}</p>
          </div>
        </Card>
        
        {/* Compatibility Section */}
        <Card className="mb-4">
          <div className="text-center mb-6">
            <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-[var(--primary-terracotta)]/10 flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl text-[var(--primary-terracotta)]">{match.compatibility}%</div>
              </div>
            </div>
            <h3 className="mb-1">Great match!</h3>
            <p className="text-[var(--text-secondary)]">Here's why:</p>
          </div>
          
          {/* Compatibility Breakdown */}
          <div className="space-y-4">
            {match.compatibilityBreakdown.map((item) => (
              <div key={item.category}>
                <div className="flex justify-between mb-1">
                  <span>{item.category}</span>
                  <span className="text-[var(--primary-terracotta)]">{item.score}%</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden mb-1">
                  <div 
                    className="h-full bg-[var(--primary-terracotta)] rounded-full transition-all"
                    style={{ width: `${item.score}%` }}
                  />
                </div>
                <p className="text-caption text-[var(--text-secondary)]">{item.note}</p>
              </div>
            ))}
          </div>
        </Card>
        
        {/* Shared Traits */}
        <Card className="mb-4">
          <h3 className="mb-3">You both...</h3>
          <div className="flex flex-wrap gap-2">
            {getSharedTraits().map((trait) => (
              <Chip key={trait} variant="success">
                {trait}
              </Chip>
            ))}
          </div>
        </Card>
        
        {/* Housing Details */}
        {match.housingStatus === 'has-flat' && (
          <Card className="mb-4">
            <h3 className="mb-4">Housing Details</h3>
            <div className="space-y-3 text-[var(--text-secondary)]">
              <div className="flex justify-between">
                <span>Location:</span>
                <span className="text-[var(--text-primary)]">{match.address}</span>
              </div>
              <div className="flex justify-between">
                <span>Rent:</span>
                <span className="text-[var(--text-primary)]">${match.rent}/month</span>
              </div>
              <div className="flex justify-between">
                <span>Available:</span>
                <span className="text-[var(--text-primary)]">{match.availableRooms} bedroom</span>
              </div>
              <div className="flex justify-between">
                <span>Move-in:</span>
                <span className="text-[var(--text-primary)]">{match.moveInDate}</span>
              </div>
              <div className="flex justify-between">
                <span>Lease:</span>
                <span className="text-[var(--text-primary)]">{match.leaseLength}</span>
              </div>
            </div>
          </Card>
        )}
        
        {/* Expandable Preference Sections */}
        <div className="space-y-3">
          <ExpandableSection
            title="Lifestyle Habits"
            expanded={expandedSections.includes('lifestyle')}
            onToggle={() => toggleSection('lifestyle')}
          >
            <div className="space-y-2 text-[var(--text-secondary)]">
              <p><strong>Tidiness:</strong> {match.preferences.lifestyle.tidiness}/5</p>
              <p><strong>Clean frequency:</strong> {match.preferences.lifestyle.cleanFrequency}</p>
              <p><strong>Sleep schedule:</strong> {match.preferences.lifestyle.sleepSchedule}</p>
            </div>
          </ExpandableSection>
          
          <ExpandableSection
            title="Social & Hosting"
            expanded={expandedSections.includes('social')}
            onToggle={() => toggleSection('social')}
          >
            <div className="space-y-2 text-[var(--text-secondary)]">
              <p><strong>Social energy:</strong> {match.preferences.social.socialEnergy}/5</p>
              <p><strong>Hangout preference:</strong> {match.preferences.social.roommateHangout}</p>
              <p><strong>Hosting:</strong> {match.preferences.social.hostingFrequency}</p>
            </div>
          </ExpandableSection>
          
          <ExpandableSection
            title="Kitchen & Food"
            expanded={expandedSections.includes('kitchen')}
            onToggle={() => toggleSection('kitchen')}
          >
            <div className="space-y-2 text-[var(--text-secondary)]">
              <p><strong>Cooking:</strong> {match.preferences.kitchen.cookingFrequency}</p>
              <p><strong>Diet:</strong> {match.preferences.kitchen.dietaryPreferences.join(', ')}</p>
              <p><strong>Shared meals:</strong> {match.preferences.kitchen.sharedMeals}</p>
            </div>
          </ExpandableSection>
          
          <ExpandableSection
            title="Pets & Substances"
            expanded={expandedSections.includes('pets')}
            onToggle={() => toggleSection('pets')}
          >
            <div className="space-y-2 text-[var(--text-secondary)]">
              <p><strong>Has pets:</strong> {match.preferences.pets.hasPets ? 'Yes' : 'No'}</p>
              <p><strong>OK with pets:</strong> {match.preferences.pets.okWithPets ? 'Yes' : 'No'}</p>
            </div>
          </ExpandableSection>
        </div>
      </div>
      
      {/* Bottom Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[var(--border)] shadow-lg">
        <div className="max-w-md mx-auto px-6 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
          <Button 
            variant="primary" 
            size="large"
            onClick={() => onSendMessage(match.id)}
          >
            Send Message
          </Button>
        </div>
      </div>
    </div>
  );
}

function ExpandableSection({ 
  title, 
  expanded, 
  onToggle, 
  children 
}: { 
  title: string; 
  expanded: boolean; 
  onToggle: () => void; 
  children: React.ReactNode;
}) {
  return (
    <Card padding="medium" onClick={onToggle}>
      <div className="cursor-pointer">
        <div className="flex items-center justify-between mb-2">
          <h4>{title}</h4>
          {expanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </div>
        {expanded && <div className="mt-4">{children}</div>}
      </div>
    </Card>
  );
}