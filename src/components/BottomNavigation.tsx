import React from 'react';
import { Heart, Home, MessageCircle, User, Sparkles } from 'lucide-react';

interface BottomNavigationProps {
  currentScreen: string;
  onNavigate: (screen: string) => void;
  unreadCount?: number;
}

export function BottomNavigation({ currentScreen, onNavigate, unreadCount = 0 }: BottomNavigationProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-[var(--border)] shadow-lg z-50 pb-8">
      <div className="max-w-md mx-auto px-4 py-2">
        <div className="flex items-center justify-around">
          <button
            onClick={() => onNavigate('matches')}
            className={`flex flex-col items-center justify-center py-2 px-3 rounded-xl transition-all relative min-w-[60px] ${
              currentScreen === 'matches'
                ? 'text-[var(--primary-terracotta)] bg-[var(--primary-terracotta)]/10'
                : 'text-[var(--text-secondary)] hover:text-[var(--primary-terracotta)]'
            }`}
          >
            <Heart size={22} className={currentScreen === 'matches' ? 'mb-1' : 'mb-1'} />
            <span className={`text-[10px] ${currentScreen === 'matches' ? 'font-semibold' : ''}`}>
              Matches
            </span>
          </button>
          <button
            onClick={() => onNavigate('swipe')}
            className={`flex flex-col items-center justify-center py-2 px-3 rounded-xl transition-all relative min-w-[60px] ${
              currentScreen === 'swipe'
                ? 'text-[var(--primary-terracotta)] bg-[var(--primary-terracotta)]/10'
                : 'text-[var(--text-secondary)] hover:text-[var(--primary-terracotta)]'
            }`}
          >
            <Sparkles size={22} className={currentScreen === 'swipe' ? 'mb-1' : 'mb-1'} />
            <span className={`text-[10px] ${currentScreen === 'swipe' ? 'font-semibold' : ''}`}>
              Swipe
            </span>
          </button>
          <button
            onClick={() => onNavigate('housing')}
            className={`flex flex-col items-center justify-center py-2 px-3 rounded-xl transition-all relative min-w-[60px] ${
              currentScreen === 'housing'
                ? 'text-[var(--primary-terracotta)] bg-[var(--primary-terracotta)]/10'
                : 'text-[var(--text-secondary)] hover:text-[var(--primary-terracotta)]'
            }`}
          >
            <Home size={22} className={currentScreen === 'housing' ? 'mb-1' : 'mb-1'} />
            <span className={`text-[10px] ${currentScreen === 'housing' ? 'font-semibold' : ''}`}>
              Housing
            </span>
          </button>
          <button
            onClick={() => onNavigate('messages')}
            className={`flex flex-col items-center justify-center py-2 px-3 rounded-xl transition-all relative min-w-[60px] ${
              currentScreen === 'messages'
                ? 'text-[var(--primary-terracotta)] bg-[var(--primary-terracotta)]/10'
                : 'text-[var(--text-secondary)] hover:text-[var(--primary-terracotta)]'
            }`}
          >
            <MessageCircle size={22} className={currentScreen === 'messages' ? 'mb-1' : 'mb-1'} />
            <span className={`text-[10px] ${currentScreen === 'messages' ? 'font-semibold' : ''}`}>
              Messages
            </span>
            {/* Badge for unread messages */}
            {unreadCount > 0 && (
              <span className="absolute top-1 right-2 w-4 h-4 bg-[var(--primary-terracotta)] text-white rounded-full flex items-center justify-center text-[9px] font-semibold">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>
          <button
            onClick={() => onNavigate('profile')}
            className={`flex flex-col items-center justify-center py-2 px-3 rounded-xl transition-all relative min-w-[60px] ${
              currentScreen === 'profile'
                ? 'text-[var(--primary-terracotta)] bg-[var(--primary-terracotta)]/10'
                : 'text-[var(--text-secondary)] hover:text-[var(--primary-terracotta)]'
            }`}
          >
            <User size={22} className={currentScreen === 'profile' ? 'mb-1' : 'mb-1'} />
            <span className={`text-[10px] ${currentScreen === 'profile' ? 'font-semibold' : ''}`}>
              Profile
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
}