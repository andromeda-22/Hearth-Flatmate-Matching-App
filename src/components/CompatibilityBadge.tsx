import React from 'react';
import { getCompatibilityColor } from '../utils/matchScore';

interface CompatibilityBadgeProps {
  score: number;
  size?: 'small' | 'medium' | 'large';
  showLabel?: boolean;
  className?: string;
}

export function CompatibilityBadge({ 
  score, 
  size = 'medium', 
  showLabel = false,
  className = '' 
}: CompatibilityBadgeProps) {
  const { bg, text, label } = getCompatibilityColor(score);

  const sizeClasses = {
    small: 'px-2 py-1 text-xs',
    medium: 'px-3 py-1.5 text-sm',
    large: 'px-4 py-2 text-base',
  };

  return (
    <div className={`inline-flex items-center gap-2 rounded-full ${bg} ${text} ${sizeClasses[size]} font-semibold ${className}`}>
      <span>{score}% Match</span>
      {showLabel && size !== 'small' && (
        <span className="opacity-80 font-normal">• {label}</span>
      )}
    </div>
  );
}

interface CompatibilityIndicatorProps {
  score: number;
  className?: string;
}

/**
 * Circular compatibility indicator for profile cards
 */
export function CompatibilityIndicator({ score, className = '' }: CompatibilityIndicatorProps) {
  const { text } = getCompatibilityColor(score);
  
  // Calculate color based on score
  const getColor = () => {
    if (score >= 80) return '#10b981'; // green
    if (score >= 70) return '#eab308'; // yellow
    if (score >= 60) return '#f97316'; // orange
    return '#6b7280'; // gray
  };

  const color = getColor();
  const circumference = 2 * Math.PI * 36; // radius = 36
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <svg className="transform -rotate-90" width="80" height="80">
        {/* Background circle */}
        <circle
          cx="40"
          cy="40"
          r="36"
          stroke="#f3f4f6"
          strokeWidth="6"
          fill="none"
        />
        {/* Progress circle */}
        <circle
          cx="40"
          cy="40"
          r="36"
          stroke={color}
          strokeWidth="6"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.5s ease' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={`text-xl font-bold ${text}`}>{score}%</span>
        <span className="text-xs text-[var(--text-secondary)]">match</span>
      </div>
    </div>
  );
}
