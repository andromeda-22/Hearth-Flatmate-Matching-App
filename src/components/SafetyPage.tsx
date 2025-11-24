import React from 'react';
import { Card } from './hearth/Card';
import { Button } from './hearth/Button';
import { 
  ChevronLeft, 
  Shield, 
  MapPin, 
  Users, 
  Phone, 
  AlertTriangle,
  CheckCircle,
  Eye,
  MessageCircle,
  Home
} from 'lucide-react';

interface SafetyPageProps {
  onBack: () => void;
}

export function SafetyPage({ onBack }: SafetyPageProps) {
  return (
    <div className="min-h-screen bg-[var(--background-cream)]">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-md mx-auto px-6 py-4 flex items-center gap-4">
          <button 
            onClick={onBack}
            className="text-[var(--text-secondary)] hover:text-[var(--primary-terracotta)]"
          >
            <ChevronLeft size={24} />
          </button>
          <h2>Safety Guidelines</h2>
        </div>
      </div>
      
      <div className="max-w-md mx-auto px-6 py-8 space-y-6">
        {/* Introduction */}
        <Card>
          <div className="flex items-center gap-3 mb-4">
            <div className="size-12 rounded-full bg-[#D96F4E]/10 flex items-center justify-center">
              <Shield className="size-6 text-[#D96F4E]" />
            </div>
            <div className="flex-1">
              <h3 className="mb-1">Your Safety Matters</h3>
              <p className="text-caption text-[var(--text-secondary)]">
                Follow these guidelines to stay safe
              </p>
            </div>
          </div>
          
          <p className="text-[var(--text-secondary)]">
            Finding the right roommate is exciting, but safety should always come first. 
            Follow these guidelines to protect yourself throughout the process.
          </p>
        </Card>
        
        {/* Meeting in Person */}
        <div>
          <h3 className="mb-3 px-4 text-[var(--text-secondary)]">Meeting in Person</h3>
          
          <Card className="space-y-4">
            <div className="flex gap-3">
              <div className="size-8 rounded-full bg-[#D96F4E]/10 flex items-center justify-center shrink-0 mt-1">
                <MapPin className="size-4 text-[#D96F4E]" />
              </div>
              <div>
                <p className="mb-1">Meet in Public Places</p>
                <p className="text-caption text-[var(--text-secondary)]">
                  Always choose busy, public locations like coffee shops or restaurants for first meetings. 
                  Never go to someone's home alone on the first meeting.
                </p>
              </div>
            </div>
            
            <div className="flex gap-3">
              <div className="size-8 rounded-full bg-[#D96F4E]/10 flex items-center justify-center shrink-0 mt-1">
                <Users className="size-4 text-[#D96F4E]" />
              </div>
              <div>
                <p className="mb-1">Bring a Friend</p>
                <p className="text-caption text-[var(--text-secondary)]">
                  Consider bringing a trusted friend or family member to the first meeting. 
                  Let others know where you're going and when you expect to return.
                </p>
              </div>
            </div>
            
            <div className="flex gap-3">
              <div className="size-8 rounded-full bg-[#D96F4E]/10 flex items-center justify-center shrink-0 mt-1">
                <Phone className="size-4 text-[#D96F4E]" />
              </div>
              <div>
                <p className="mb-1">Share Your Plans</p>
                <p className="text-caption text-[var(--text-secondary)]">
                  Tell someone where you're meeting, who you're meeting, and when you'll check in. 
                  Keep your phone charged and accessible.
                </p>
              </div>
            </div>
          </Card>
        </div>
        
        {/* Online Communication */}
        <div>
          <h3 className="mb-3 px-4 text-[var(--text-secondary)]">Online Communication</h3>
          
          <Card className="space-y-4">
            <div className="flex gap-3">
              <div className="size-8 rounded-full bg-[#D96F4E]/10 flex items-center justify-center shrink-0 mt-1">
                <MessageCircle className="size-4 text-[#D96F4E]" />
              </div>
              <div>
                <p className="mb-1">Keep Conversations on Hearth</p>
                <p className="text-caption text-[var(--text-secondary)]">
                  Use Hearth's messaging system until you feel comfortable. Avoid sharing personal 
                  contact information like phone number or address too soon.
                </p>
              </div>
            </div>
            
            <div className="flex gap-3">
              <div className="size-8 rounded-full bg-[#D96F4E]/10 flex items-center justify-center shrink-0 mt-1">
                <Eye className="size-4 text-[#D96F4E]" />
              </div>
              <div>
                <p className="mb-1">Verify Identities</p>
                <p className="text-caption text-[var(--text-secondary)]">
                  Look for verified profiles (email and photo badges). Video chat before meeting 
                  in person to confirm identity.
                </p>
              </div>
            </div>
            
            <div className="flex gap-3">
              <div className="size-8 rounded-full bg-[#D96F4E]/10 flex items-center justify-center shrink-0 mt-1">
                <AlertTriangle className="size-4 text-[#D96F4E]" />
              </div>
              <div>
                <p className="mb-1">Watch for Red Flags</p>
                <p className="text-caption text-[var(--text-secondary)]">
                  Be cautious of anyone who refuses to video chat, pressures you to decide quickly, 
                  or asks for money upfront.
                </p>
              </div>
            </div>
          </Card>
        </div>
        
        {/* Viewing Properties */}
        <div>
          <h3 className="mb-3 px-4 text-[var(--text-secondary)]">Viewing Properties</h3>
          
          <Card className="space-y-4">
            <div className="flex gap-3">
              <div className="size-8 rounded-full bg-[#D96F4E]/10 flex items-center justify-center shrink-0 mt-1">
                <Home className="size-4 text-[#D96F4E]" />
              </div>
              <div>
                <p className="mb-1">Visit During Daylight</p>
                <p className="text-caption text-[var(--text-secondary)]">
                  Schedule property viewings during daytime hours in well-lit areas. 
                  This helps you see the space clearly and feel safer.
                </p>
              </div>
            </div>
            
            <div className="flex gap-3">
              <div className="size-8 rounded-full bg-[#D96F4E]/10 flex items-center justify-center shrink-0 mt-1">
                <CheckCircle className="size-4 text-[#D96F4E]" />
              </div>
              <div>
                <p className="mb-1">Verify Legitimacy</p>
                <p className="text-caption text-[var(--text-secondary)]">
                  Confirm the person actually lives there or has authority to rent. Search the 
                  address online and watch for scam listings.
                </p>
              </div>
            </div>
          </Card>
        </div>
        
        {/* Red Flags Warning */}
        <Card className="bg-red-50 border-red-200">
          <div className="flex items-start gap-3">
            <AlertTriangle className="size-5 text-red-600 shrink-0 mt-1" />
            <div>
              <p className="mb-2 text-red-900">Warning Signs to Watch For</p>
              <ul className="text-caption text-red-800 space-y-1">
                <li>• Requests for money before meeting</li>
                <li>• Unwillingness to video chat or meet in person</li>
                <li>• Pressure to make quick decisions</li>
                <li>• Incomplete or fake profiles</li>
                <li>• Requests for personal financial information</li>
                <li>• Rental price significantly below market rate</li>
                <li>• Inappropriate or uncomfortable messages</li>
              </ul>
            </div>
          </div>
        </Card>
        
        {/* Trust Your Instincts */}
        <Card className="bg-[#D96F4E]/5 border-[#D96F4E]/20">
          <div className="flex items-start gap-3">
            <div className="size-8 rounded-full bg-[#D96F4E]/20 flex items-center justify-center shrink-0">
              <Shield className="size-4 text-[#D96F4E]" />
            </div>
            <div>
              <p className="mb-2 text-[#4A4A4A]">Trust Your Instincts</p>
              <p className="text-caption text-[var(--text-secondary)]">
                If something feels off or too good to be true, it probably is. 
                Don't ignore uncomfortable feelings. You can always say no and report suspicious behavior.
              </p>
            </div>
          </div>
        </Card>
        
        {/* Report Section */}
        <div className="text-center pt-4">
          <p className="text-caption text-[var(--text-secondary)] mb-3">
            See something suspicious?
          </p>
          <p className="text-caption text-[var(--text-secondary)] mb-4">
            Report users directly from their profile or use the Report button 
            in any conversation. Your safety is our priority.
          </p>
        </div>
        
        {/* Emergency Contacts */}
        <Card className="bg-yellow-50 border-yellow-200">
          <p className="mb-2 text-yellow-900">Emergency Contacts</p>
          <p className="text-caption text-yellow-800">
            <strong>Emergency:</strong> 911<br />
            <strong>National Sexual Assault Hotline:</strong> 1-800-656-4673<br />
            <strong>Domestic Violence Hotline:</strong> 1-800-799-7233
          </p>
        </Card>
      </div>
    </div>
  );
}
