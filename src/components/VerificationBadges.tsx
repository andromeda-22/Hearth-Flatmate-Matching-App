import React from 'react';
import { CheckCircle2, ShieldCheck } from 'lucide-react';

interface VerificationBadgesProps {
  emailVerified?: boolean;
  photoVerified?: boolean;
  size?: 'sm' | 'md' | 'lg';
  showLabels?: boolean;
  className?: string;
}

export function VerificationBadges({
  emailVerified = false,
  photoVerified = false,
  size = 'md',
  showLabels = false,
  className = ''
}: VerificationBadgesProps) {
  if (!emailVerified && !photoVerified) {
    return null;
  }

  const iconSizes = {
    sm: 'size-3.5',
    md: 'size-4',
    lg: 'size-5'
  };

  const iconSize = iconSizes[size];

  return (
    <div className={`flex items-center gap-1 ${className}`}>
      {emailVerified && (
        <div
          className="flex items-center gap-1"
          title="Email verified"
        >
          <CheckCircle2 className={`${iconSize} text-[#D96F4E]`} />
          {showLabels && (
            <span className="text-[#4A4A4A]">
              Email
            </span>
          )}
        </div>
      )}
      
      {photoVerified && (
        <div
          className="flex items-center gap-1"
          title="Photo verified"
        >
          <ShieldCheck className={`${iconSize} text-[#D96F4E]`} />
          {showLabels && (
            <span className="text-[#4A4A4A]">
              Photo
            </span>
          )}
        </div>
      )}
    </div>
  );
}

interface VerificationStatusProps {
  emailVerified?: boolean;
  photoVerified?: boolean;
  verificationDate?: string;
  className?: string;
}

export function VerificationStatus({
  emailVerified = false,
  photoVerified = false,
  verificationDate,
  className = ''
}: VerificationStatusProps) {
  const verificationCount = (emailVerified ? 1 : 0) + (photoVerified ? 1 : 0);
  
  if (verificationCount === 0) {
    return (
      <div className={`flex items-center gap-2 p-3 bg-[#FFF9F7] rounded-2xl border border-[#F5E5E0] ${className}`}>
        <div className="size-8 rounded-full bg-gray-100 flex items-center justify-center">
          <ShieldCheck className="size-4 text-gray-400" />
        </div>
        <div className="flex-1">
          <p className="text-[#4A4A4A] leading-tight">Not verified</p>
          <p className="text-[#8C8C8C] text-xs leading-tight">Complete verification to build trust</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-2 p-3 bg-[#FFF9F7] rounded-2xl border border-[#F5E5E0] ${className}`}>
      <div className="size-8 rounded-full bg-[#D96F4E]/10 flex items-center justify-center">
        <ShieldCheck className="size-4 text-[#D96F4E]" />
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <p className="text-[#4A4A4A] leading-tight">
            {verificationCount === 2 ? 'Fully verified' : 'Partially verified'}
          </p>
          <VerificationBadges
            emailVerified={emailVerified}
            photoVerified={photoVerified}
            size="sm"
          />
        </div>
        {verificationDate && (
          <p className="text-[#8C8C8C] text-xs leading-tight">
            Verified {new Date(verificationDate).toLocaleDateString('en-US', { 
              month: 'short', 
              year: 'numeric' 
            })}
          </p>
        )}
      </div>
    </div>
  );
}
