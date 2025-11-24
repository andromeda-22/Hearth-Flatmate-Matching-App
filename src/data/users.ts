// User data compatible with the app's User interface
import { SAMPLE_PROFILES, UserProfile } from './sampleProfiles';

export interface User {
  id: string;
  name: string;
  age: number;
  email?: string;
  photos: string[];
  bio: string;
  location: string;
  occupation: 'student' | 'professional';
  university?: string;
  hasHousing: boolean;
  lookingForRoommatesCount?: number;
  preferences: {
    cleanliness?: string;
    sleepSchedule?: string;
    guests?: string;
    budget?: {
      min: number;
      max: number;
    };
    petsOwned?: string;
    smoking?: string;
    drinking?: string;
  };
  verifications?: {
    email: boolean;
    phone: boolean;
    linkedIn: boolean;
    studentId: boolean;
    governmentId: boolean;
  };
  lastActive?: string;
}

// Convert UserProfile to User format
function convertProfileToUser(profile: UserProfile): User {
  return {
    id: profile.id,
    name: profile.name,
    age: profile.age,
    email: `${profile.name.toLowerCase().replace(' ', '.')}@example.com`,
    photos: [profile.photo],
    bio: profile.bio,
    location: profile.neighborhood,
    occupation: profile.role === 'Working Professional' ? 'professional' : 'student',
    university: profile.university,
    hasHousing: profile.housingStatus === 'has-flat',
    lookingForRoommatesCount: profile.housingStatus === 'has-flat' ? Math.floor(Math.random() * 2) + 1 : undefined,
    preferences: {
      cleanliness: profile.cleanliness >= 4 ? 'very clean' : profile.cleanliness >= 3 ? 'moderately clean' : 'casual',
      sleepSchedule: profile.schedule === 'early-bird' ? 'Early Bird' : profile.schedule === 'night-owl' ? 'Night Owl' : 'Regular',
      guests: profile.guestPolicy,
      budget: profile.budget,
      petsOwned: profile.pets === 'No pets' ? undefined : profile.pets,
      smoking: profile.smoking,
      drinking: profile.alcohol,
    },
    verifications: {
      email: Math.random() > 0.2, // 80% have email verified
      phone: Math.random() > 0.3, // 70% have phone verified
      linkedIn: Math.random() > 0.5, // 50% have LinkedIn verified
      studentId: profile.role !== 'Working Professional' && Math.random() > 0.4, // 60% of students
      governmentId: Math.random() > 0.7, // 30% have ID verified
    },
    lastActive: generateLastActive(),
  };
}

function generateLastActive(): string {
  const now = new Date();
  const hoursAgo = Math.floor(Math.random() * 72); // 0-72 hours ago
  const minutesAgo = Math.floor(Math.random() * 60);
  
  if (hoursAgo === 0) {
    if (minutesAgo < 5) return 'Active now';
    return `Active ${minutesAgo}m ago`;
  } else if (hoursAgo < 24) {
    return `Active ${hoursAgo}h ago`;
  } else {
    const daysAgo = Math.floor(hoursAgo / 24);
    return `Active ${daysAgo}d ago`;
  }
}

// Export users array
export const users: User[] = SAMPLE_PROFILES.map(convertProfileToUser);

// Export helper functions
export function getUserById(id: string): User | undefined {
  return users.find(u => u.id === id);
}

export function getUsersWithHousing(): User[] {
  return users.filter(u => u.hasHousing);
}

export function getUsersLookingForHousing(): User[] {
  return users.filter(u => !u.hasHousing);
}
