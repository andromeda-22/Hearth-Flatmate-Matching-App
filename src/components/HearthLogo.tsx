import React from 'react';

interface HearthLogoProps {
  size?: number;
  className?: string;
}

export function HearthLogo({ size = 40, className = '' }: HearthLogoProps) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 40 40" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Hearth logo"
    >
      {/* House shape */}
      <path 
        d="M20 4L4 16V36H16V26H24V36H36V16L20 4Z" 
        fill="#D96F4E"
        stroke="#D96F4E"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      
      {/* Heart shape in the center */}
      <path 
        d="M20 22C20 22 13 18 13 14C13 11.5 14.5 10 16.5 10C18 10 19.5 11 20 12.5C20.5 11 22 10 23.5 10C25.5 10 27 11.5 27 14C27 18 20 22 20 22Z" 
        fill="white"
        stroke="white"
        strokeWidth="0.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
