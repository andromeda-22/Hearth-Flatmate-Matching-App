import React from 'react';
import { X } from 'lucide-react';

interface ChipProps {
  children: React.ReactNode;
  variant?: 'default' | 'outline' | 'success' | 'info' | 'muted';
  onRemove?: () => void;
  onClick?: () => void;
  className?: string;
}

export function Chip({ 
  children, 
  variant = 'default', 
  onRemove, 
  onClick,
  className = '' 
}: ChipProps) {
  const variantStyles = {
    default: 'bg-[var(--muted)] text-[var(--text-primary)]',
    outline: 'bg-white border border-[var(--primary-terracotta)] text-[var(--primary-terracotta)]',
    success: 'bg-[var(--has-flat-bg)] text-[var(--has-flat-text)]',
    info: 'bg-[var(--looking-bg)] text-[var(--looking-text)]',
    muted: 'bg-[var(--flexible-bg)] text-[var(--flexible-text)]'
  };
  
  return (
    <div 
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg text-caption 
        ${variantStyles[variant]} ${onClick ? 'cursor-pointer hover:opacity-80' : ''} ${className}`}
      onClick={onClick}
    >
      <span>{children}</span>
      {onRemove && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="hover:opacity-70"
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
}
