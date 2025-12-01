import React, { useState } from 'react';
import { Button } from './hearth/Button';
import { ProgressBar } from './hearth/ProgressBar';
import { ChevronLeft } from 'lucide-react';

export interface PreferenceFormData {
  // Basic Information
  fullName: string;
  age: number;
  pronouns: string;
  gender: string;
  role: string;
  university: string;
  program: string;
  graduationYear: number;
  
  // Housing Status
  housingStatus: 'has-flat' | 'looking' | 'flexible' | '';
  city: string;
  address?: string;
  neighborhood?: string;
  rentPerPerson?: number;
  availableRooms?: number;
  moveInDate?: string;
  preferredNeighborhoods?: string[];
  budgetMin?: number;
  budgetMax?: number;
  moveInWindow?: string;
  leaseLength?: string;
  preferredRoommates?: string;
  
  // Cleanliness & Habits
  tidiness: number;
  cleanFrequency: string;
  dishesPolicy: string;
  cleaningImportance: number;
  
  // Schedule
  sleepSchedule: string;
  wakeUpTime: string;
  workSchedule: string;
  
  // Social
  socialEnergy: number;
  roommateHangout: string;
  hostingFrequency: string;
  comfortableHosting: string[];
  partyComfort: string;
  guestFrequency: string;
  overnightGuests: string;
  
  // Kitchen & Food
  cookingFrequency: string;
  dietaryPreferences: string[];
  sharedMeals: string;
  kitchenCleanliness: number;
  
  // Pets & Substances
  hasPets: boolean;
  petTypes?: string[];
  okWithPets: boolean;
  smoking: string;
  okWithSmoking: boolean;
  drinking: string;
  substances: string;
  
  // Hobbies & Interests
  hobbies: string[];
  music: string[];
  activities: string[];
  
  // Deal Breakers & Must-Haves
  dealBreakers?: {
    noSmoking: boolean;
    noPets: boolean;
    cleanlinessLevel: string | null;
    sleepScheduleMatch: boolean;
    budgetMatch: boolean;
    noPartying: boolean;
    quietEnvironment: boolean;
  };
  mustHaves?: {
    hasHousing: boolean;
    petsAllowed: boolean;
    furnished: boolean;
    separateBathroom: boolean;
    laundryInUnit: boolean;
    parking: boolean;
    nearPublicTransit: boolean;
  };
}

interface PreferenceFormProps {
  initialData: Partial<PreferenceFormData>;
  onComplete: (data: PreferenceFormData) => void;
  onBack?: () => void;
}

export interface FormStepProps {
  data: Partial<PreferenceFormData>;
  updateData: (updates: Partial<PreferenceFormData>) => void;
}

export function PreferenceForm({ initialData, onComplete, onBack }: PreferenceFormProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<Partial<PreferenceFormData>>(initialData);
  
  const updateData = (updates: Partial<PreferenceFormData>) => {
    setFormData({ ...formData, ...updates });
  };
  
  const steps = [
    { component: null, title: 'Basic Information' },
    { component: null, title: 'Housing Status' },
    { component: null, title: 'Cleanliness & Habits' },
    { component: null, title: 'Schedule' },
    { component: null, title: 'Social Preferences' },
    { component: null, title: 'Kitchen & Food' },
    { component: null, title: 'Pets & Substances' },
    { component: null, title: 'Hobbies & Interests' },
  ];
  
  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete(formData as PreferenceFormData);
    }
  };
  
  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    } else if (onBack) {
      onBack();
    }
  };
  
  return (
    <div className="min-h-screen bg-[var(--background-cream)] flex flex-col">
      {/* Header with Progress */}
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-md mx-auto px-6 py-4">
          <ProgressBar current={currentStep + 1} total={steps.length} />
        </div>
      </div>
      
      {/* Form Content */}
      <div className="flex-1 overflow-y-auto pb-24">
        <div className="max-w-md mx-auto px-6 py-8">
          {/* Step content will be rendered here */}
          <div id="form-step-content">
            {/* Steps will be injected here */}
          </div>
        </div>
      </div>
      
      {/* Bottom Navigation Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[var(--border)] shadow-lg">
        <div className="max-w-md mx-auto px-6 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))] flex items-center justify-between">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--primary-terracotta)] transition-colors"
          >
            <ChevronLeft size={20} />
            <span>Back</span>
          </button>
          
          <Button onClick={handleNext}>
            {currentStep < steps.length - 1 ? 'Continue' : 'Complete'}
          </Button>
        </div>
      </div>
    </div>
  );
}