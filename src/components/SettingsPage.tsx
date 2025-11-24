import React, { useState } from 'react';
import { Card } from './hearth/Card';
import { Button } from './hearth/Button';
import { ChevronLeft, ChevronRight, ShieldCheck, Mail, Camera, Shield } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { VerificationStatus } from './VerificationBadges';
import { getBlockedUsers, unblockUser } from '../utils/safetyUtils';
import { getProfileById } from '../data/sampleProfiles';

interface SettingsPageProps {
  onBack: () => void;
  onLogout: () => void;
  onDeleteAccount: () => void;
  onNavigateToSafety?: () => void;
}

export function SettingsPage({ onBack, onLogout, onDeleteAccount, onNavigateToSafety }: SettingsPageProps) {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState(true);
  const [privacy, setPrivacy] = useState(true);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showVerificationModal, setShowVerificationModal] = useState<'email' | 'photo' | null>(null);
  const [showBlockedUsers, setShowBlockedUsers] = useState(false);
  const [blockedUsers, setBlockedUsers] = useState(getBlockedUsers());
  
  // For demo: current user has some verification (70% have email, 50% photo)
  const [emailVerified, setEmailVerified] = useState(Math.random() < 0.7);
  const [photoVerified, setPhotoVerified] = useState(emailVerified && Math.random() < 0.5);
  const verificationDate = emailVerified ? new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString() : undefined;
  
  const isGuest = !user;
  const userEmail = user?.email || 'guest@hearth.app';
  
  const handleUnblock = (userId: string) => {
    unblockUser(userId);
    setBlockedUsers(getBlockedUsers());
  };
  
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
          <h2>Settings</h2>
        </div>
      </div>
      
      <div className="max-w-md mx-auto px-6 py-8 space-y-6">
        {/* Verification Section */}
        <div>
          <h3 className="mb-3 px-4 text-[var(--text-secondary)]">Verification</h3>
          
          <Card>
            <VerificationStatus
              emailVerified={emailVerified}
              photoVerified={photoVerified}
              verificationDate={verificationDate}
              className="mb-4"
            />
            
            <div className="space-y-3">
              {!emailVerified && (
                <Button
                  variant="secondary"
                  size="medium"
                  onClick={() => setShowVerificationModal('email')}
                  className="w-full flex items-center justify-center gap-2"
                >
                  <Mail className="size-4" />
                  Verify Email
                </Button>
              )}
              
              {emailVerified && !photoVerified && (
                <Button
                  variant="secondary"
                  size="medium"
                  onClick={() => setShowVerificationModal('photo')}
                  className="w-full flex items-center justify-center gap-2"
                >
                  <Camera className="size-4" />
                  Verify Photo
                </Button>
              )}
              
              {emailVerified && photoVerified && (
                <div className="text-center p-3 bg-[#D96F4E]/5 rounded-2xl">
                  <p className="text-[#4A4A4A]">
                    <ShieldCheck className="size-4 inline mr-1 text-[#D96F4E]" />
                    You're fully verified!
                  </p>
                </div>
              )}
            </div>
          </Card>
        </div>
        
        {/* Safety & Privacy Section */}
        <div>
          <h3 className="mb-3 px-4 text-[var(--text-secondary)]">Safety & Privacy</h3>
          
          <Card padding="none">
            <div className="divide-y divide-[var(--border)]">
              <button 
                onClick={onNavigateToSafety}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Shield className="size-5 text-[#D96F4E]" />
                  <p>Safety Guidelines</p>
                </div>
                <ChevronRight size={20} className="text-[var(--text-secondary)]" />
              </button>
              
              <button 
                onClick={() => setShowBlockedUsers(true)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <div>
                  <p className="mb-1">Blocked Users</p>
                  <p className="text-caption text-[var(--text-secondary)]">
                    {blockedUsers.length} {blockedUsers.length === 1 ? 'user' : 'users'} blocked
                  </p>
                </div>
                <ChevronRight size={20} className="text-[var(--text-secondary)]" />
              </button>
            </div>
          </Card>
        </div>
        
        {/* Account Section */}
        <div>
          <h3 className="mb-3 px-4 text-[var(--text-secondary)]">Account</h3>
          
          <Card padding="none">
            <div className="divide-y divide-[var(--border)]">
              <button className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                <div className="text-left">
                  <p className="mb-1">Email</p>
                  <p className="text-caption text-[var(--text-secondary)]">{userEmail}</p>
                </div>
                <ChevronRight size={20} className="text-[var(--text-secondary)]" />
              </button>
              
              <button className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                <div className="text-left">
                  <p>Password</p>
                </div>
                <ChevronRight size={20} className="text-[var(--text-secondary)]" />
              </button>
            </div>
          </Card>
        </div>
        
        {/* Preferences Section */}
        <div>
          <h3 className="mb-3 px-4 text-[var(--text-secondary)]">Preferences</h3>
          
          <Card padding="none">
            <div className="divide-y divide-[var(--border)]">
              <div className="px-6 py-4 flex items-center justify-between">
                <div>
                  <p className="mb-1">Notifications</p>
                  <p className="text-caption text-[var(--text-secondary)]">
                    Get notified about new matches
                  </p>
                </div>
                <button
                  onClick={() => setNotifications(!notifications)}
                  className={`w-12 h-7 rounded-full transition-colors relative ${
                    notifications ? 'bg-[var(--primary-terracotta)]' : 'bg-gray-300'
                  }`}
                >
                  <div
                    className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-transform ${
                      notifications ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
              
              <div className="px-6 py-4 flex items-center justify-between">
                <div>
                  <p className="mb-1">Profile Visibility</p>
                  <p className="text-caption text-[var(--text-secondary)]">
                    Show your profile to others
                  </p>
                </div>
                <button
                  onClick={() => setPrivacy(!privacy)}
                  className={`w-12 h-7 rounded-full transition-colors relative ${
                    privacy ? 'bg-[var(--primary-terracotta)]' : 'bg-gray-300'
                  }`}
                >
                  <div
                    className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-transform ${
                      privacy ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </Card>
        </div>
        
        {/* Support Section */}
        <div>
          <h3 className="mb-3 px-4 text-[var(--text-secondary)]">Support</h3>
          
          <Card padding="none">
            <div className="divide-y divide-[var(--border)]">
              <button className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                <p>Help Center</p>
                <ChevronRight size={20} className="text-[var(--text-secondary)]" />
              </button>
              
              <button className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                <p>Privacy Policy</p>
                <ChevronRight size={20} className="text-[var(--text-secondary)]" />
              </button>
              
              <button className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                <p>Terms of Service</p>
                <ChevronRight size={20} className="text-[var(--text-secondary)]" />
              </button>
            </div>
          </Card>
        </div>
        
        {/* Actions Section */}
        <div className="space-y-3 pt-4">
          <Button variant="secondary" size="large" onClick={onLogout}>
            Log Out
          </Button>
          
          <button
            onClick={() => setShowDeleteConfirm(true)}
            className="w-full text-red-500 hover:underline py-3"
          >
            Delete Account
          </button>
        </div>
        
        {/* App Info */}
        <div className="text-center pt-8">
          <p className="text-caption text-[var(--text-secondary)]">
            Hearth v1.0.0
          </p>
        </div>
      </div>
      
      {/* Delete Confirmation Dialog */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-6">
          <Card className="max-w-sm w-full">
            <h3 className="mb-3">Delete Account?</h3>
            <p className="text-[var(--text-secondary)] mb-6">
              Are you sure you want to delete your account? This action cannot be undone.
              All your data, messages, and matches will be permanently deleted.
            </p>
            
            <div className="flex gap-3">
              <Button 
                variant="secondary" 
                className="flex-1"
                onClick={() => setShowDeleteConfirm(false)}
              >
                Cancel
              </Button>
              <button
                onClick={() => {
                  setShowDeleteConfirm(false);
                  onDeleteAccount();
                }}
                className="flex-1 bg-red-500 text-white rounded-3xl px-6 py-3 hover:bg-red-600 transition-colors"
              >
                Delete
              </button>
            </div>
          </Card>
        </div>
      )}
      
      {/* Verification Modals */}
      {showVerificationModal === 'email' && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-6">
          <Card className="max-w-sm w-full">
            <div className="flex items-center gap-3 mb-4">
              <div className="size-10 rounded-full bg-[#D96F4E]/10 flex items-center justify-center">
                <Mail className="size-5 text-[#D96F4E]" />
              </div>
              <h3>Verify Email</h3>
            </div>
            
            <p className="text-[var(--text-secondary)] mb-4">
              We'll send a verification link to <span className="text-[#4A4A4A]">{userEmail}</span>. 
              Click the link to verify your email address.
            </p>
            
            <div className="bg-[#FFF9F7] p-4 rounded-2xl mb-6">
              <p className="text-[#4A4A4A]">
                ✓ Increases trust with potential roommates<br />
                ✓ Required for photo verification<br />
                ✓ Helps protect your account
              </p>
            </div>
            
            <div className="flex gap-3">
              <Button 
                variant="secondary" 
                className="flex-1"
                onClick={() => setShowVerificationModal(null)}
              >
                Cancel
              </Button>
              <Button 
                variant="primary" 
                className="flex-1"
                onClick={() => {
                  // Demo: instantly verify
                  setEmailVerified(true);
                  setShowVerificationModal(null);
                }}
              >
                Send Link
              </Button>
            </div>
          </Card>
        </div>
      )}
      
      {showVerificationModal === 'photo' && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-6">
          <Card className="max-w-sm w-full">
            <div className="flex items-center gap-3 mb-4">
              <div className="size-10 rounded-full bg-[#D96F4E]/10 flex items-center justify-center">
                <Camera className="size-5 text-[#D96F4E]" />
              </div>
              <h3>Verify Photo</h3>
            </div>
            
            <p className="text-[var(--text-secondary)] mb-4">
              Take a quick selfie to verify your identity. This helps build trust and keeps our community safe.
            </p>
            
            <div className="bg-[#FFF9F7] p-4 rounded-2xl mb-6">
              <p className="text-[#4A4A4A]">
                ✓ Show you're a real person<br />
                ✓ Get priority in search results<br />
                ✓ Build trust with matches<br />
                ✓ Keep the community safe
              </p>
            </div>
            
            <div className="flex gap-3">
              <Button 
                variant="secondary" 
                className="flex-1"
                onClick={() => setShowVerificationModal(null)}
              >
                Cancel
              </Button>
              <Button 
                variant="primary" 
                className="flex-1"
                onClick={() => {
                  // Demo: instantly verify
                  setPhotoVerified(true);
                  setShowVerificationModal(null);
                }}
              >
                Take Selfie
              </Button>
            </div>
          </Card>
        </div>
      )}
      
      {/* Blocked Users Modal */}
      {showBlockedUsers && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-6">
          <Card className="max-w-sm w-full max-h-[80vh] flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h3>Blocked Users</h3>
              <button 
                onClick={() => setShowBlockedUsers(false)}
                className="text-[var(--text-secondary)] hover:text-[var(--primary-terracotta)]"
              >
                ✕
              </button>
            </div>
            
            {blockedUsers.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-[var(--text-secondary)]">
                  You haven't blocked any users yet.
                </p>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto -mx-6 px-6">
                <div className="space-y-3">
                  {blockedUsers.map((blocked) => {
                    const profile = getProfileById(blocked.userId);
                    return (
                      <div key={blocked.userId} className="flex items-center gap-3 p-3 bg-[#FFF9F7] rounded-2xl">
                        <div className="flex-1">
                          <p className="text-[#4A4A4A] mb-1">
                            {profile?.name || 'Unknown User'}
                          </p>
                          <p className="text-xs text-[#8C8C8C]">
                            Blocked {new Date(blocked.blockedAt).toLocaleDateString()}
                          </p>
                        </div>
                        <button
                          onClick={() => handleUnblock(blocked.userId)}
                          className="text-[#D96F4E] hover:underline"
                        >
                          Unblock
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
            
            <div className="mt-6 pt-4 border-t border-[var(--border)]">
              <Button 
                variant="secondary" 
                size="large"
                onClick={() => setShowBlockedUsers(false)}
              >
                Close
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}