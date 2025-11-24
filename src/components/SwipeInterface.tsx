import React, { useState, useRef, useEffect } from 'react';
import { HearthHeader } from './HearthHeader';
import { User } from '../data/users';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { X, Heart, Info, MapPin, Briefcase, GraduationCap, Home, MessageCircle } from 'lucide-react';
import { motion, useMotionValue, useTransform, PanInfo } from 'motion/react';
import { CompatibilityBadge } from './CompatibilityBadge';
import { calculateMatchScore, getMockCurrentUser } from '../utils/matchScore';

interface SwipeInterfaceProps {
  users: User[];
  onBack: () => void;
  onLike: (userId: string) => void;
  onPass: (userId: string) => void;
  onViewProfile: (userId: string) => void;
  currentUserId: string;
}

export function SwipeInterface({ 
  users, 
  onBack, 
  onLike, 
  onPass, 
  onViewProfile,
  currentUserId 
}: SwipeInterfaceProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showInfo, setShowInfo] = useState(false);

  const currentUser = users[currentIndex];
  const hasMoreUsers = currentIndex < users.length - 1;

  const handleLike = () => {
    if (currentUser) {
      onLike(currentUser.id);
      nextCard();
    }
  };

  const handlePass = () => {
    if (currentUser) {
      onPass(currentUser.id);
      nextCard();
    }
  };

  const nextCard = () => {
    if (hasMoreUsers) {
      setCurrentIndex(prev => prev + 1);
      setShowInfo(false);
    }
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-[var(--background-cream)]">
        <HearthHeader 
          title="Swipe" 
          onBack={onBack}
          showBackButton={true}
        />
        <div className="flex flex-col items-center justify-center h-[calc(100vh-200px)] px-6 text-center">
          <div className="w-20 h-20 bg-[var(--background-cream)] rounded-full flex items-center justify-center mb-6 border-4 border-[var(--border-light)]">
            <Heart size={40} className="text-[var(--primary-terracotta)]" />
          </div>
          <h2 className="text-2xl mb-3">No More Matches</h2>
          <p className="text-[var(--text-secondary)] max-w-xs mb-6">
            You've seen all available matches! Check back later for new members.
          </p>
          <button
            onClick={onBack}
            className="px-6 py-3 bg-[var(--primary-terracotta)] text-white rounded-xl"
          >
            Back to Matches
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--background-cream)]">
      <HearthHeader 
        title="Swipe" 
        onBack={onBack}
        showBackButton={true}
      />

      {/* Progress Indicator */}
      <div className="px-6 py-3">
        <div className="flex items-center justify-between text-sm text-[var(--text-secondary)] mb-2">
          <span>{currentIndex + 1} of {users.length}</span>
          <span>{users.length - currentIndex - 1} remaining</span>
        </div>
        <div className="h-1 bg-[var(--border-light)] rounded-full overflow-hidden">
          <div 
            className="h-full bg-[var(--primary-terracotta)] transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / users.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Card Stack */}
      <div className="relative px-6 pt-4 pb-32">
        <div className="relative h-[calc(100vh-340px)] max-h-[600px]">
          {/* Next Card (Background) */}
          {hasMoreUsers && users[currentIndex + 1] && (
            <div className="absolute inset-0">
              <div className="w-full h-full bg-white rounded-3xl shadow-lg scale-95 opacity-50" />
            </div>
          )}

          {/* Current Card */}
          <SwipeCard
            user={currentUser}
            onSwipeLeft={handlePass}
            onSwipeRight={handleLike}
            onShowInfo={() => setShowInfo(!showInfo)}
            showInfo={showInfo}
            onViewProfile={() => onViewProfile(currentUser.id)}
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="fixed bottom-16 left-0 right-0 bg-white border-t border-[var(--border-light)] px-6 py-6 safe-area-bottom">
        <div className="flex items-center justify-center gap-6 max-w-md mx-auto">
          {/* Pass Button */}
          <button
            onClick={handlePass}
            className="w-16 h-16 bg-white border-2 border-[var(--border-medium)] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform active:scale-95"
          >
            <X size={28} className="text-[var(--text-secondary)]" />
          </button>

          {/* Info Button */}
          <button
            onClick={() => setShowInfo(!showInfo)}
            className="w-12 h-12 bg-[var(--primary-terracotta)]/10 rounded-full flex items-center justify-center hover:scale-110 transition-transform active:scale-95"
          >
            <Info size={20} className="text-[var(--primary-terracotta)]" />
          </button>

          {/* Like Button */}
          <button
            onClick={handleLike}
            className="w-16 h-16 bg-[var(--primary-terracotta)] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform active:scale-95"
          >
            <Heart size={28} className="text-white fill-white" />
          </button>
        </div>

        {/* Keyboard Shortcuts Hint */}
        <p className="text-center text-xs text-[var(--text-secondary)] mt-4">
          Swipe left to pass • Swipe right to like
        </p>
      </div>
    </div>
  );
}

function SwipeCard({ 
  user, 
  onSwipeLeft, 
  onSwipeRight,
  onShowInfo,
  showInfo,
  onViewProfile
}: { 
  user: User; 
  onSwipeLeft: () => void;
  onSwipeRight: () => void;
  onShowInfo: () => void;
  showInfo: boolean;
  onViewProfile: () => void;
}) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-30, 30]);
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0, 1, 1, 1, 0]);

  // Calculate match score
  const mockCurrentUser = getMockCurrentUser();
  const matchScore = calculateMatchScore(mockCurrentUser, user);

  const handleDragEnd = (event: any, info: PanInfo) => {
    const threshold = 100;
    if (info.offset.x > threshold) {
      onSwipeRight();
    } else if (info.offset.x < -threshold) {
      onSwipeLeft();
    }
  };

  return (
    <motion.div
      className="absolute inset-0"
      style={{ x, rotate, opacity }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      whileTap={{ cursor: 'grabbing' }}
    >
      <div className="w-full h-full bg-white rounded-3xl shadow-2xl overflow-hidden cursor-grab active:cursor-grabbing">
        {/* Photo */}
        <div className="relative h-[65%]">
          <ImageWithFallback
            src={user.photos[0]}
            alt={user.name}
            className="w-full h-full object-cover"
          />
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60" />

          {/* Compatibility Badge */}
          <div className="absolute top-4 left-4 z-10">
            <CompatibilityBadge score={matchScore.overall} size="medium" />
          </div>

          {/* Like/Nope Indicators */}
          <motion.div
            className="absolute top-8 left-8 px-6 py-3 border-4 border-green-500 rounded-2xl"
            style={{ 
              opacity: useTransform(x, [0, 100], [0, 1]),
              rotate: -20
            }}
          >
            <span className="text-3xl font-bold text-green-500">LIKE</span>
          </motion.div>

          <motion.div
            className="absolute top-8 right-8 px-6 py-3 border-4 border-red-500 rounded-2xl"
            style={{ 
              opacity: useTransform(x, [-100, 0], [1, 0]),
              rotate: 20
            }}
          >
            <span className="text-3xl font-bold text-red-500">NOPE</span>
          </motion.div>

          {/* User Info Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            <div className="flex items-end justify-between mb-2">
              <div>
                <h2 className="text-3xl mb-1">{user.name}, {user.age}</h2>
                <p className="text-sm opacity-90 flex items-center gap-1">
                  <MapPin size={14} />
                  {user.location}
                </p>
              </div>
              <button
                onClick={onShowInfo}
                className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
              >
                <Info size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Info Section */}
        <div className="h-[35%] overflow-y-auto p-6 space-y-4">
          {!showInfo ? (
            <>
              {/* Quick Info */}
              <div className="flex items-center gap-4 text-sm">
                {user.occupation === 'student' ? (
                  <span className="flex items-center gap-1 text-[var(--text-secondary)]">
                    <GraduationCap size={16} />
                    Student
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-[var(--text-secondary)]">
                    <Briefcase size={16} />
                    Professional
                  </span>
                )}
                <span className="flex items-center gap-1 text-[var(--text-secondary)]">
                  <Home size={16} />
                  {user.hasHousing ? 'Has Housing' : 'Looking for Housing'}
                </span>
              </div>

              {/* Bio */}
              <p className="text-[var(--text-secondary)]">
                {user.bio || 'No bio yet'}
              </p>

              {/* View Full Profile Button */}
              <button
                onClick={onViewProfile}
                className="w-full py-3 bg-[var(--background-cream)] text-[var(--primary-terracotta)] rounded-xl flex items-center justify-center gap-2 hover:bg-[var(--primary-terracotta)]/10 transition-colors"
              >
                <Info size={18} />
                View Full Profile
              </button>
            </>
          ) : (
            <>
              {/* Detailed Info */}
              <div className="space-y-3">
                <div>
                  <h4 className="text-sm text-[var(--text-secondary)] mb-1">Lifestyle</h4>
                  <div className="flex flex-wrap gap-2">
                    {user.preferences.cleanliness && (
                      <span className="px-3 py-1 bg-[var(--background-cream)] rounded-full text-sm">
                        🧹 {user.preferences.cleanliness}
                      </span>
                    )}
                    {user.preferences.sleepSchedule && (
                      <span className="px-3 py-1 bg-[var(--background-cream)] rounded-full text-sm">
                        😴 {user.preferences.sleepSchedule}
                      </span>
                    )}
                    {user.preferences.guests && (
                      <span className="px-3 py-1 bg-[var(--background-cream)] rounded-full text-sm">
                        👥 {user.preferences.guests}
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm text-[var(--text-secondary)] mb-1">Budget</h4>
                  <p className="text-sm">${user.preferences.budget?.min || 0} - ${user.preferences.budget?.max || 0}/month</p>
                </div>

                {user.preferences.petsOwned && (
                  <div>
                    <h4 className="text-sm text-[var(--text-secondary)] mb-1">Pets</h4>
                    <p className="text-sm">{user.preferences.petsOwned}</p>
                  </div>
                )}

                <div>
                  <h4 className="text-sm text-[var(--text-secondary)] mb-1">Looking For</h4>
                  <p className="text-sm">
                    {user.hasHousing ? `${user.lookingForRoommatesCount || 1} roommate${(user.lookingForRoommatesCount || 1) > 1 ? 's' : ''}` : 'Housing and roommate(s)'}
                  </p>
                </div>
              </div>

              {/* Message Button */}
              <button
                onClick={onViewProfile}
                className="w-full py-3 bg-[var(--primary-terracotta)] text-white rounded-xl flex items-center justify-center gap-2 hover:bg-[var(--primary-terracotta-dark)] transition-colors"
              >
                <MessageCircle size={18} />
                Send Message
              </button>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
}