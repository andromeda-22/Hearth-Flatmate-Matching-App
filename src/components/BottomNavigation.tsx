import React from 'react';
import { Heart, Home, MessageCircle, User, Sparkles } from 'lucide-react';

interface BottomNavigationProps {
  currentScreen: string;
  onNavigate: (screen: string) => void;
  unreadCount?: number;
}

export function BottomNavigation({ currentScreen, onNavigate, unreadCount = 0 }: BottomNavigationProps) {
  const navItems = [
    { id: 'matches', icon: Heart, label: 'Matches' },
    { id: 'swipe', icon: Sparkles, label: 'Swipe' },
    { id: 'housing', icon: Home, label: 'Housing' },
    { id: 'messages', icon: MessageCircle, label: 'Messages', badge: unreadCount },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[var(--border-light)] safe-area-bottom z-50">
      <div className="flex items-center justify-around px-2 py-2 max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentScreen === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center justify-center py-2 px-3 rounded-xl transition-all relative min-w-[60px] ${
                isActive
                  ? 'text-[var(--primary-terracotta)] bg-[var(--primary-terracotta)]/10'
                  : 'text-[var(--text-secondary)] hover:text-[var(--primary-terracotta)]'
              }`}
            >
              <Icon size={22} className={isActive ? 'mb-1' : 'mb-1'} />
              <span className={`text-[10px] ${isActive ? 'font-semibold' : ''}`}>
                {item.label}
              </span>
              
              {/* Badge for unread messages */}
              {item.badge && item.badge > 0 && (
                <span className="absolute top-1 right-2 w-4 h-4 bg-[var(--primary-terracotta)] text-white rounded-full flex items-center justify-center text-[9px] font-semibold">
                  {item.badge > 9 ? '9+' : item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
