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
        <div className="relative" style={{ height: 'calc(100vh - 380px)' }}>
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
          
          {/* Action Buttons - At Card Bottom Corners */}
          <div className="absolute bottom-4 left-3 right-3 pointer-events-none">
            <div className="flex items-center justify-between pointer-events-auto">
              {/* Pass Button - Bottom Left */}
              <button
                onClick={handlePass}
                className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform active:scale-95 z-20"
              >
                <X size={28} className="text-red-500" />
              </button>

              {/* Like Button - Bottom Right */}
              <button
                onClick={handleLike}
                className="w-16 h-16 bg-[var(--primary-terracotta)] rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform active:scale-95 z-20"
              >
                <Heart size={28} className="text-white fill-white" />
              </button>
            </div>
          </div>
        </div>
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
        {/* Photo - Full Height */}
        <div className="relative h-full">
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

          {/* User Info Overlay - Positioned Higher Up */}
          <div className="absolute bottom-16 left-0 right-0 p-6 text-white">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <h2 className="text-3xl mb-1">{user.name}, {user.age}</h2>
                <p className="text-sm opacity-90 flex items-center gap-1 mb-2">
                  <MapPin size={14} />
                  {user.location}
                </p>
                
                {/* Quick Info Icons */}
                <div className="flex items-center gap-3 text-xs opacity-90">
                  {user.occupation === 'student' ? (
                    <span className="flex items-center gap-1">
                      <GraduationCap size={14} />
                      Student
                    </span>
                  ) : (
                    <span className="flex items-center gap-1">
                      <Briefcase size={14} />
                      Professional
                    </span>
                  )}
                  <span className="flex items-center gap-1">
                    <Home size={14} />
                    {user.hasHousing ? 'Has Housing' : 'Seeking'}
                  </span>
                </div>
              </div>
              
              <button
                onClick={onViewProfile}
                className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors flex-shrink-0"
              >
                <Info size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}