import React from 'react';
import { Camera } from 'lucide-react';

interface ProfilePhotoProps {
  src?: string;
  name: string;
  size?: 'small' | 'medium' | 'large' | 'xlarge';
  editable?: boolean;
  onEdit?: () => void;
  className?: string;
}

export function ProfilePhoto({ 
  src, 
  name, 
  size = 'medium', 
  editable = false,
  onEdit,
  className = '' 
}: ProfilePhotoProps) {
  const sizeStyles = {
    small: 'w-12 h-12 text-sm',
    medium: 'w-16 h-16 text-lg',
    large: 'w-24 h-24 text-2xl',
    xlarge: 'w-32 h-32 text-3xl'
  };
  
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };
  
  return (
    <div className={`relative ${className}`}>
      <div 
        className={`${sizeStyles[size]} rounded-full overflow-hidden border-2 border-white shadow-md
          ${!src ? 'bg-[var(--primary-terracotta)] text-white flex items-center justify-center' : ''}`}
      >
        {src ? (
          <img src={src} alt={name} className="w-full h-full object-cover" />
        ) : (
          <span>{getInitials(name)}</span>
        )}
      </div>
      
      {editable && (
        <button
          onClick={onEdit}
          className="absolute bottom-0 right-0 w-8 h-8 bg-[var(--primary-terracotta)] text-white rounded-full
            flex items-center justify-center shadow-md hover:bg-[var(--secondary-clay)] transition-colors"
        >
          <Camera size={16} />
        </button>
      )}
    </div>
  );
}
