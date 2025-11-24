import React from 'react';
import { HearthLogo } from './HearthLogo';
import { ChevronLeft } from 'lucide-react';

interface HearthHeaderProps {
  title?: string;
  onBack?: () => void;
  rightActions?: React.ReactNode;
  showLogo?: boolean;
}

export function HearthHeader({ title, onBack, rightActions, showLogo = false }: HearthHeaderProps) {
  return (
    <div className="bg-white shadow-sm sticky top-0 z-10">
      <div className="max-w-md mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {onBack && (
            <button 
              onClick={onBack}
              className="text-[var(--text-secondary)] hover:text-[var(--primary-terracotta)] transition-colors"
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
