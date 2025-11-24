import React from 'react';
import { HearthHeader } from './HearthHeader';
import { User } from '../data/users';
import { MatchScore, calculateMatchScore, getMockCurrentUser } from '../utils/matchScore';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  Sparkles, CheckCircle2, AlertCircle, 
  Home, DollarSign, Moon, Users, Heart, CleaningServices 
} from 'lucide-react';

interface CompatibilityBreakdownPageProps {
  user: User;
  onBack: () => void;
}

export function CompatibilityBreakdownPage({ user, onBack }: CompatibilityBreakdownPageProps) {
  const currentUser = getMockCurrentUser();
  const matchScore = calculateMatchScore(currentUser, user);

  return (
    <div className="min-h-screen bg-[var(--background-cream)]">
      <HearthHeader 
        title="Compatibility" 
        onBack={onBack}
        showBackButton={true}
      />

      <div className="px-6 pb-24 space-y-6">
        {/* Header Card */}
        <div className="bg-white rounded-3xl p-6 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="relative">
              <ImageWithFallback
                src={user.photos[0]}
                alt={user.name}
                className="w-20 h-20 rounded-2xl object-cover"
              />
            </div>
            <div className="flex-1">
              <h2 className="text-xl mb-1">{user.name}, {user.age}</h2>
              <p className="text-sm text-[var(--text-secondary)]">{user.location}</p>
            </div>
          </div>

          {/* Overall Score */}
          <div className="relative">
            <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-[var(--primary-terracotta)] to-orange-400 transition-all duration-1000"
                style={{ width: `${matchScore.overall}%` }}
              />
            </div>
            <div className="flex items-center justify-between mt-3">
              <span className="text-sm text-[var(--text-secondary)]">Compatibility</span>
              <span className="text-2xl text-[var(--primary-terracotta)]">{matchScore.overall}%</span>
            </div>
          </div>
        </div>

        {/* Why We Matched */}
        {matchScore.reasons.length > 0 && (
          <div className="bg-white rounded-3xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles size={24} className="text-[var(--primary-terracotta)]" />
              <h3 className="text-lg">Why We Matched</h3>
            </div>
            <div className="space-y-3">
              {matchScore.reasons.map((reason, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-green-500 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-[var(--text-secondary)]">{reason}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Compatibility Breakdown */}
        <div className="bg-white rounded-3xl p-6 shadow-sm">
          <h3 className="text-lg mb-4">Compatibility Breakdown</h3>
          <div className="space-y-4">
            <CompatibilityBar
              icon={<CleaningServices size={20} />}
              label="Cleanliness"
              score={matchScore.breakdown.cleanliness}
              userValue={user.preferences.cleanliness}
            />
            <CompatibilityBar
              icon={<Moon size={20} />}
              label="Sleep Schedule"
              score={matchScore.breakdown.schedule}
              userValue={user.preferences.sleepSchedule}
            />
            <CompatibilityBar
              icon={<Users size={20} />}
              label="Social / Guests"
              score={matchScore.breakdown.social}
              userValue={user.preferences.guests}
            />
            <CompatibilityBar
              icon={<DollarSign size={20} />}
              label="Budget"
              score={matchScore.breakdown.budget}
              userValue={user.preferences.budget ? `$${user.preferences.budget.min}-${user.preferences.budget.max}` : undefined}
            />
            <CompatibilityBar
              icon={<Heart size={20} />}
              label="Habits"
              score={matchScore.breakdown.habits}
              userValue={user.preferences.smoking}
            />
            <CompatibilityBar
              icon={<Home size={20} />}
              label="Lifestyle"
              score={matchScore.breakdown.lifestyle}
              userValue={user.occupation === 'student' ? 'Student' : 'Professional'}
            />
          </div>
        </div>

        {/* Deal Breakers (if any) */}
        {matchScore.dealBreakers.length > 0 && (
          <div className="bg-orange-50 border border-orange-200 rounded-3xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <AlertCircle size={24} className="text-orange-600" />
              <h3 className="text-lg text-orange-900">Potential Concerns</h3>
            </div>
            <div className="space-y-3">
              {matchScore.dealBreakers.map((dealBreaker, index) => (
                <div key={index} className="flex items-start gap-3">
                  <AlertCircle size={20} className="text-orange-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-orange-900">{dealBreaker}</p>
                </div>
              ))}
              <p className="text-xs text-orange-700 mt-4">
                💡 These are areas where your preferences differ. Consider discussing them if you match!
              </p>
            </div>
          </div>
        )}

        {/* Preference Comparison */}
        <div className="bg-white rounded-3xl p-6 shadow-sm">
          <h3 className="text-lg mb-4">Your Preferences vs Theirs</h3>
          <div className="space-y-4">
            <PreferenceComparison
              label="Cleanliness"
              yourValue={currentUser.preferences.cleanliness || 'Not specified'}
              theirValue={user.preferences.cleanliness || 'Not specified'}
              match={matchScore.breakdown.cleanliness >= 70}
            />
            <PreferenceComparison
              label="Sleep Schedule"
              yourValue={currentUser.preferences.sleepSchedule || 'Not specified'}
              theirValue={user.preferences.sleepSchedule || 'Not specified'}
              match={matchScore.breakdown.schedule >= 70}
            />
            <PreferenceComparison
              label="Guests"
              yourValue={currentUser.preferences.guests || 'Not specified'}
              theirValue={user.preferences.guests || 'Not specified'}
              match={matchScore.breakdown.social >= 70}
            />
            <PreferenceComparison
              label="Budget"
              yourValue={currentUser.preferences.budget ? `$${currentUser.preferences.budget.min}-${currentUser.preferences.budget.max}` : 'Not specified'}
              theirValue={user.preferences.budget ? `$${user.preferences.budget.min}-${user.preferences.budget.max}` : 'Not specified'}
              match={matchScore.breakdown.budget >= 70}
            />
            <PreferenceComparison
              label="Smoking"
              yourValue={currentUser.preferences.smoking || 'Not specified'}
              theirValue={user.preferences.smoking || 'Not specified'}
              match={matchScore.breakdown.habits >= 70}
            />
          </div>
        </div>

        {/* Tips Section */}
        <div className="bg-gradient-to-br from-[#FFF9F5] to-[#FFE8DD] rounded-3xl p-6">
          <h3 className="text-lg mb-3">💡 Getting to Know Each Other</h3>
          <div className="space-y-2 text-sm text-[var(--text-secondary)]">
            <p>• Message them to discuss living arrangements</p>
            <p>• Ask about their daily routines and habits</p>
            <p>• Discuss house rules and expectations</p>
            <p>• Consider a video call before meeting in person</p>
            <p>• Always meet in a public place for safety</p>
          </div>
        </div>
      </div>
    </div>
  );
}

interface CompatibilityBarProps {
  icon: React.ReactNode;
  label: string;
  score: number;
  userValue?: string;
}

function CompatibilityBar({ icon, label, score, userValue }: CompatibilityBarProps) {
  const getColor = () => {
    if (score >= 80) return 'bg-green-500';
    if (score >= 60) return 'bg-yellow-500';
    if (score >= 40) return 'bg-orange-500';
    return 'bg-red-400';
  };

  const getTextColor = () => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    if (score >= 40) return 'text-orange-600';
    return 'text-red-500';
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-[var(--text-secondary)]">{icon}</span>
          <span className="text-sm">{label}</span>
        </div>
        <span className={`text-sm ${getTextColor()}`}>{score}%</span>
      </div>
      {userValue && (
        <p className="text-xs text-[var(--text-secondary)] mb-2">Their preference: {userValue}</p>
      )}
      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
        <div 
          className={`h-full ${getColor()} transition-all duration-500`}
          style={{ width: `${score}%` }}
        />
      </div>
    </div>
  );
}

interface PreferenceComparisonProps {
  label: string;
  yourValue: string;
  theirValue: string;
  match: boolean;
}

function PreferenceComparison({ label, yourValue, theirValue, match }: PreferenceComparisonProps) {
  return (
    <div className="flex items-start justify-between gap-4 py-3 border-b border-[var(--border-light)] last:border-0">
      <div className="flex-1">
        <p className="text-sm text-[var(--text-secondary)] mb-1">{label}</p>
        <p className="text-sm">You: {yourValue}</p>
        <p className="text-sm">Them: {theirValue}</p>
      </div>
      <div className="flex-shrink-0">
        {match ? (
          <CheckCircle2 size={20} className="text-green-500" />
        ) : (
          <AlertCircle size={20} className="text-orange-500" />
        )}
      </div>
    </div>
  );
}
