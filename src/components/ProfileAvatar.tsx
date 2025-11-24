import { useState } from 'react';

interface ProfileAvatarProps {
  src: string;
  alt: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const sizeClasses = {
  sm: 'w-10 h-10',
  md: 'w-16 h-16',
  lg: 'w-24 h-24',
  xl: 'w-32 h-32'
};

export function ProfileAvatar({ src, alt, size = 'md', className = '' }: ProfileAvatarProps) {
  const [imageError, setImageError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Fallback to gradient if image fails to load
  const getFallbackGradient = (name: string) => {
    const colors = [
      'from-[#D96F4E] to-[#B35336]',
      'from-[#F5E6D3] to-[#D96F4E]',
      'from-[#B35336] to-[#8B4226]',
      'from-[#E8C5B5] to-[#D96F4E]',
      'from-[#F0D4C8] to-[#B35336]',
    ];
    
    // Use name to consistently select a gradient
    const index = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % colors.length;
    return colors[index];
  };

  const getInitials = (name: string) => {
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  if (imageError) {
    return (
      <div 
        className={`${sizeClasses[size]} ${className} rounded-full bg-gradient-to-br ${getFallbackGradient(alt)} flex items-center justify-center text-white font-semibold shadow-sm`}
      >
        <span className={size === 'sm' ? 'text-xs' : size === 'xl' ? 'text-2xl' : 'text-base'}>
          {getInitials(alt)}
        </span>
      </div>
    );
  }

  return (
    <div className={`${sizeClasses[size]} ${className} rounded-full overflow-hidden bg-[#F5E6D3] relative`}>
      {isLoading && (
        <div className="absolute inset-0 bg-[#F5E6D3] animate-pulse" />
      )}
      <img
        src={src}
        alt={alt}
        className={`w-full h-full object-cover transition-opacity duration-300 ${isLoading ? 'opacity-0' : 'opacity-100'}`}
        onLoad={() => setIsLoading(false)}
        onError={() => {
          setImageError(true);
          setIsLoading(false);
        }}
        loading="lazy"
      />
    </div>
  );
}
