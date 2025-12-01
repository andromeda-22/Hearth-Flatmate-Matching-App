import React from 'react';
import { Button } from './hearth/Button';
import { Card } from './hearth/Card';
import { ClipboardCheck, Users, MessageCircle } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { HearthLogo } from './HearthLogo';

interface LandingPageProps {
  onGetStarted: () => void;
  onLogin: () => void;
  onGuestBrowse?: () => void;
}

export function LandingPage({ onGetStarted, onLogin, onGuestBrowse }: LandingPageProps) {
  return (
    <div className="min-h-screen overflow-x-hidden overflow-y-auto" style={{ scrollBehavior: 'smooth' }}>
      {/* Hero Section with Background Image */}
      <div className="relative min-h-[600px] flex flex-col items-center justify-start pb-20">
        {/* Background Image with Overlay - Fixed positioning to prevent overflow */}
        <div className="absolute inset-0 w-full h-full">
          <div 
            className="w-full h-full"
            style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1587280963766-6f31d3647a1f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHJvb21tYXRlcyUyMGxpdmluZyUyMHJvb218ZW58MXx8fHwxNzYzODQyMzQyfDA&ixlib=rb-4.1.0&q=80&w=1080)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat'
            }}
          />
          {/* Dark overlay for better text readability */}
          <div 
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(180deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.3) 100%)'
            }}
          />
        </div>
        
        {/* Hero Content */}
        <div className="relative z-10 w-full px-6 text-center text-white flex flex-col items-center">
          {/* Logo - 64px margin from top (48px notch + 16px spacing) */}
          <div className="mt-16 mb-8">
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 shadow-2xl">
              <HearthLogo size={48} />
              <h1 className="text-3xl" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.3)' }}>Hearth</h1>
            </div>
          </div>
          
          {/* Main Headline - 32px below logo */}
          <h2 
            className="text-4xl mb-4 max-w-[320px] leading-tight" 
            style={{ textShadow: '0 2px 12px rgba(0,0,0,0.5)' }}
          >
            Find Flatmates Who Actually Feel Like Home
          </h2>
          
          {/* Subheading - 16px below headline */}
          <p 
            className="text-body-large mb-10 max-w-[300px] opacity-90" 
            style={{ textShadow: '0 1px 6px rgba(0,0,0,0.4)' }}
          >
            Browse compatible roommates, see who has housing, connect directly
          </p>
          
          {/* CTA Buttons - 40px below subheading, max 90% width */}
          <div className="flex flex-col gap-4 w-full" style={{ maxWidth: '90%' }}>
            <Button variant="primary" size="large" onClick={onGetStarted}>
              Find My Flatmate
            </Button>
            <Button variant="secondary" size="large" onClick={onLogin}>
              Log In
            </Button>
            {onGuestBrowse && (
              <Button variant="tertiary" size="large" onClick={onGuestBrowse}>
                Browse as Guest
              </Button>
            )}
          </div>
        </div>
      </div>
      
      {/* Features Section - 80px spacing from hero, separate white section */}
      <div className="bg-white rounded-t-3xl -mt-6 relative z-20">
        <div className="px-6 pt-10 pb-10 max-w-md mx-auto">
          {/* Feature Cards with 24px spacing */}
          <div className="space-y-6">
            <FeatureCard
              icon={<ClipboardCheck size={32} className="text-[var(--primary-terracotta)]" />}
              title="Complete Your Preferences"
              description="Take a 5-minute questionnaire to share your lifestyle, habits, and what you're looking for in a flatmate."
            />
            
            <FeatureCard
              icon={<Users size={32} className="text-[var(--primary-terracotta)]" />}
              title="See Everyone Ranked"
              description="Browse all users ranked by compatibility. See who has housing and who's looking, all in one place."
            />
            
            <FeatureCard
              icon={<MessageCircle size={32} className="text-[var(--primary-terracotta)]" />}
              title="Connect Directly"
              description="Free messaging with no paywalls. Chat with potential flatmates and find your perfect match."
            />
          </div>
          
          {/* Social Proof */}
          <div className="mt-12 text-center">
            <p className="text-[var(--text-secondary)] mb-3">
              Join 50+ students and professionals
            </p>
            <div className="flex items-center justify-center gap-2">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div 
                    key={i}
                    className="w-10 h-10 rounded-full bg-[var(--primary-terracotta)] border-2 border-white flex items-center justify-center text-white text-sm"
                  >
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Footer Links - 40px bottom padding for safe area */}
          <div className="mt-12 pb-10 flex justify-center gap-6 text-[var(--text-secondary)] text-caption">
            <button className="hover:text-[var(--primary-terracotta)]">About</button>
            <button className="hover:text-[var(--primary-terracotta)]">Contact</button>
            <button className="hover:text-[var(--primary-terracotta)]">Privacy</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function FeatureCard({ 
  icon, 
  title, 
  description 
}: { 
  icon: React.ReactNode; 
  title: string; 
  description: string;
}) {
  return (
    <Card>
      <div className="flex gap-4">
        <div className="flex-shrink-0 mt-1">
          {icon}
        </div>
        <div>
          <h3 className="mb-2">{title}</h3>
          <p className="text-[var(--text-secondary)]">
            {description}
          </p>
        </div>
      </div>
    </Card>
  );
}