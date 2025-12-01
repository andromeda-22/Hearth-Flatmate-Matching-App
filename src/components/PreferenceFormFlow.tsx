import React, { useState } from 'react';
import { Button } from './hearth/Button';
import { ProgressBar } from './hearth/ProgressBar';
import { ChevronLeft } from 'lucide-react';
import { PreferenceFormData } from './PreferenceForm';
import { BasicInformation } from './forms/BasicInformation';
import { HousingStatus } from './forms/HousingStatus';
import { CleanlinessHabits } from './forms/CleanlinessHabits';
import { SchedulePreferences } from './forms/SchedulePreferences';
import { SocialPreferences } from './forms/SocialPreferences';
import { KitchenFood } from './forms/KitchenFood';
import { PetsSubstances } from './forms/PetsSubstances';
import { HobbiesInterests } from './forms/HobbiesInterests';
import { DealBreakers } from './forms/DealBreakers';
import { useAuth } from '../contexts/AuthContext';
import { projectId } from '../utils/supabase/info.tsx';

interface PreferenceFormFlowProps {
  onComplete: (data: PreferenceFormData) => void;
  onBack?: () => void;
}

export function PreferenceFormFlow({ onComplete, onBack }: PreferenceFormFlowProps) {
  const { session, refreshUser } = useAuth();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<Partial<PreferenceFormData>>({});
  const [saving, setSaving] = useState(false);
  
  const updateData = (updates: Partial<PreferenceFormData>) => {
    setFormData({ ...formData, ...updates });
  };
  
  const steps = [
    { component: BasicInformation, title: 'Basic Information' },
    { component: HousingStatus, title: 'Housing Status' },
    { component: CleanlinessHabits, title: 'Cleanliness & Habits' },
    { component: SchedulePreferences, title: 'Schedule' },
    { component: SocialPreferences, title: 'Social Preferences' },
    { component: KitchenFood, title: 'Kitchen & Food' },
    { component: PetsSubstances, title: 'Pets & Substances' },
    { component: HobbiesInterests, title: 'Hobbies & Interests' },
    { component: DealBreakers, title: 'Deal Breakers' },
  ];
  
  const CurrentStepComponent = steps[currentStep].component;
  
  const savePreferences = async (preferences: PreferenceFormData) => {
    if (!session?.access_token) {
      console.error('No auth token available');
      return false;
    }
    
    try {
      setSaving(true);
      
      // Mock save to localStorage for demo purposes
      // In production, this would save to the server
      const storedUser = localStorage.getItem('hearth_current_user');
      if (storedUser) {
        const user = JSON.parse(storedUser);
        user.preferences = preferences;
        user.profileComplete = true;
        localStorage.setItem('hearth_current_user', JSON.stringify(user));
        
        // Also update in users list
        const existingUsers = JSON.parse(localStorage.getItem('hearth_users') || '[]');
        const userIndex = existingUsers.findIndex((u: any) => u.id === user.id);
        if (userIndex !== -1) {
          existingUsers[userIndex] = user;
          localStorage.setItem('hearth_users', JSON.stringify(existingUsers));
        }
      }
      
      await refreshUser();
      return true;
    } catch (error) {
      console.error('Error saving preferences:', error);
      return false;
    } finally {
      setSaving(false);
    }
  };
  
  const handleNext = async () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
      window.scrollTo(0, 0);
    } else {
      // Final step - save to database
      const success = await savePreferences(formData as PreferenceFormData);
      if (success) {
        onComplete(formData as PreferenceFormData);
      } else {
        alert('Failed to save preferences. Please try again.');
      }
    }
  };
  
  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      window.scrollTo(0, 0);
    } else if (onBack) {
      onBack();
    }
  };
  
  return (
    <div className="min-h-screen bg-[var(--background-cream)] flex flex-col">
      {/* Header with Progress */}
      <div className="bg-white shadow-sm sticky top-0 z-10 pt-12">
        <div className="max-w-md mx-auto px-6 py-4">
          <ProgressBar current={currentStep + 1} total={steps.length} />
        </div>
      </div>
      
      {/* Form Content */}
      <div className="flex-1 overflow-y-auto pb-24">
        <div className="max-w-md mx-auto px-6 py-8">
          <CurrentStepComponent data={formData} updateData={updateData} />
        </div>
      </div>
      
      {/* Bottom Navigation Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[var(--border)] shadow-lg pb-8">
        <div className="max-w-md mx-auto px-6 pt-4 flex items-center justify-between">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--primary-terracotta)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={currentStep === 0 && !onBack}
          >
            <ChevronLeft size={20} />
            <span>Back</span>
          </button>
          
          <Button onClick={handleNext} disabled={saving}>
            {saving ? 'Saving...' : currentStep < steps.length - 1 ? 'Continue' : 'Complete'}
          </Button>
        </div>
      </div>
    </div>
  );
}