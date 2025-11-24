import React from 'react';
import { Home, Search, GitMerge } from 'lucide-react';

interface BadgeProps {
  type: 'has-flat' | 'looking' | 'flexible';
  className?: string;
}

export function Badge({ type, className = '' }: BadgeProps) {
  const config = {
    'has-flat': {
      icon: Home,
      text: 'Has flat',
      bgColor: 'bg-[var(--has-flat-bg)]',
      textColor: 'text-[var(--has-flat-text)]'
    },
    'looking': {
      icon: Search,
      text: 'Looking',
      bgColor: 'bg-[var(--looking-bg)]',
      textColor: 'text-[var(--looking-text)]'
    },
    'flexible': {
      icon: GitMerge,
      text: 'Flexible',
      bgColor: 'bg-[var(--flexible-bg)]',
      textColor: 'text-[var(--flexible-text)]'
    }
  };
  
  const { icon: Icon, text, bgColor, textColor } = config[type];
  
  return (
    <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full ${bgColor} ${className}`}>
      <Icon size={14} className={textColor} />
      <span className={`text-caption ${textColor}`}>{text}</span>
    </div>
  );
}
