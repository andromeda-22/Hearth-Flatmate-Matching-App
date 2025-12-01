import React from 'react';
import { HearthLogo } from './HearthLogo';
import { ChevronLeft } from 'lucide-react';

interface HearthHeaderProps {
  title?: string;
  onBack?: () => void;
  rightActions?: React.ReactNode;
  showLogo?: boolean;
  showBackButton?: boolean; // Support legacy prop name
}

export function HearthHeader({ title, onBack, rightActions, showLogo = false, showBackButton }: HearthHeaderProps) {
  // Use showBackButton if provided, otherwise use onBack presence
  const shouldShowBack = showBackButton !== undefined ? showBackButton : !!onBack;
  
  return (
    <div className="bg-white shadow-sm sticky top-0 z-10 pt-12">
      <div className="max-w-md mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {shouldShowBack && onBack && (
            <button 
              onClick={onBack}
              className="text-[var(--text-secondary)] hover:text-[var(--primary-terracotta)] transition-colors min-w-[24px] min-h-[24px] flex items-center justify-center"
              aria-label="Go back"
            >
              <ChevronLeft size={24} />
            </button>
          )}
          {showLogo && <HearthLogo size={28} />}
          {title && <h2 className="mb-0">{title}</h2>}
        </div>
        {rightActions && (
          <div className="flex items-center gap-4">
            {rightActions}
          </div>
        )}
      </div>
    </div>
  );
}