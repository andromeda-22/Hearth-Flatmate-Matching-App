import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  padding?: 'none' | 'small' | 'medium' | 'large';
}

export function Card({ children, className = '', onClick, padding = 'medium' }: CardProps) {
  const paddingStyles = {
    none: 'p-0',
    small: 'p-4',
    medium: 'p-6',
    large: 'p-8'
  };
  
  return (
    <div 
      className={`bg-[var(--surface-white)] rounded-2xl shadow-card ${paddingStyles[padding]} ${
        onClick ? 'cursor-pointer hover:shadow-lg transition-shadow duration-200' : ''
      } ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
