import { User } from '../data/users';

export interface MatchScore {
  overall: number; // 0-100
  breakdown: {
    lifestyle: number; // 0-100
    cleanliness: number; // 0-100
    schedule: number; // 0-100
    social: number; // 0-100
    budget: number; // 0-100
    habits: number; // 0-100
  };
  reasons: string[];
  dealBreakers: string[];
  isHighMatch: boolean; // 80%+
  isGoodMatch: boolean; // 60%+
}

/**
 * Calculate compatibility score between two users based on their preferences
 */
export function calculateMatchScore(currentUser: User, otherUser: User): MatchScore {
  const breakdown = {
    lifestyle: calculateLifestyleScore(currentUser, otherUser),
    cleanliness: calculateCleanlinessScore(currentUser, otherUser),
    schedule: calculateScheduleScore(currentUser, otherUser),
    social: calculateSocialScore(currentUser, otherUser),
    budget: calculateBudgetScore(currentUser, otherUser),
    habits: calculateHabitsScore(currentUser, otherUser),
  };

  // Weighted average - some factors matter more
  const weights = {
    lifestyle: 1.2,
    cleanliness: 1.5, // Very important
    schedule: 1.0,
    social: 1.0,
    budget: 1.3, // Important
    habits: 1.2,
  };

  const totalWeight = Object.values(weights).reduce((sum, w) => sum + w, 0);
  const overall = Math.round(
    (breakdown.lifestyle * weights.lifestyle +
      breakdown.cleanliness * weights.cleanliness +
      breakdown.schedule * weights.schedule +
      breakdown.social * weights.social +
      breakdown.budget * weights.budget +
      breakdown.habits * weights.habits) /
      totalWeight
  );

  const reasons = generateMatchReasons(currentUser, otherUser, breakdown);
  const dealBreakers = identifyDealBreakers(currentUser, otherUser);

  return {
    overall: Math.min(100, Math.max(0, overall)),
    breakdown,
    reasons,
    dealBreakers,
    isHighMatch: overall >= 80,
    isGoodMatch: overall >= 60,
  };
}

function calculateCleanlinessScore(user1: User, user2: User): number {
  const clean1 = cleanlinessToNumber(user1.preferences.cleanliness);
  const clean2 = cleanlinessToNumber(user2.preferences.cleanliness);
  
  const difference = Math.abs(clean1 - clean2);
  
  // Perfect match (same level)
  if (difference === 0) return 100;
  // One level apart
  if (difference === 1) return 80;
  // Two levels apart
  if (difference === 2) return 50;
  // Very different
  return 20;
}

function cleanlinessToNumber(cleanliness?: string): number {
  switch (cleanliness?.toLowerCase()) {
    case 'very clean':
      return 5;
    case 'moderately clean':
      return 3;
    case 'casual':
      return 1;
    default:
      return 3; // Default to moderate
  }
}

function calculateScheduleScore(user1: User, user2: User): number {
  const schedule1 = user1.preferences.sleepSchedule?.toLowerCase();
  const schedule2 = user2.preferences.sleepSchedule?.toLowerCase();

  // Exact match
  if (schedule1 === schedule2) return 100;

  // Regular schedule is compatible with both
  if (schedule1 === 'regular' || schedule2 === 'regular') return 70;

  // Early bird vs Night owl is problematic
  if (
    (schedule1 === 'early bird' && schedule2 === 'night owl') ||
    (schedule1 === 'night owl' && schedule2 === 'early bird')
  ) {
    return 30;
  }

  return 60;
}

function calculateSocialScore(user1: User, user2: User): number {
  const guests1 = user1.preferences.guests?.toLowerCase() || '';
  const guests2 = user2.preferences.guests?.toLowerCase() || '';

  // Both want same guest policy
  if (guests1 === guests2) return 100;

  // Compatible policies
  if (
    (guests1.includes('occasionally') && guests2.includes('occasionally')) ||
    (guests1.includes('rarely') && guests2.includes('occasionally'))
  ) {
    return 80;
  }

  // One wants frequent, other wants rarely
  if (
    (guests1.includes('frequently') && guests2.includes('rarely')) ||
    (guests1.includes('rarely') && guests2.includes('frequently'))
  ) {
    return 30;
  }

  return 60;
}

function calculateBudgetScore(user1: User, user2: User): number {
  const budget1 = user1.preferences.budget;
  const budget2 = user2.preferences.budget;

  if (!budget1 || !budget2) return 50; // Neutral if not specified

  // Calculate overlap
  const overlapMin = Math.max(budget1.min, budget2.min);
  const overlapMax = Math.min(budget1.max, budget2.max);

  // No overlap
  if (overlapMin > overlapMax) return 10;

  // Calculate percentage of overlap
  const overlapRange = overlapMax - overlapMin;
  const user1Range = budget1.max - budget1.min;
  const user2Range = budget2.max - budget2.min;
  const avgRange = (user1Range + user2Range) / 2;

  const overlapPercentage = (overlapRange / avgRange) * 100;

  return Math.min(100, Math.max(20, overlapPercentage));
}

function calculateHabitsScore(user1: User, user2: User): number {
  let score = 100;
  let compatibilityFactors = 0;

  // Smoking compatibility
  const smoking1 = user1.preferences.smoking?.toLowerCase() || '';
  const smoking2 = user2.preferences.smoking?.toLowerCase() || '';

  if (smoking1 && smoking2) {
    compatibilityFactors++;
    if (smoking1 === smoking2) {
      // Perfect match
    } else if (smoking1.includes('non-smoker') && smoking2.includes('occasional')) {
      score -= 20;
    } else if (smoking1.includes('non-smoker') && smoking2.includes('regular')) {
      score -= 40; // Major incompatibility
    } else if (smoking2.includes('non-smoker') && smoking1.includes('regular')) {
      score -= 40;
    } else {
      score -= 10;
    }
  }

  // Drinking compatibility
  const drinking1 = user1.preferences.drinking?.toLowerCase() || '';
  const drinking2 = user2.preferences.drinking?.toLowerCase() || '';

  if (drinking1 && drinking2) {
    compatibilityFactors++;
    if (drinking1 === drinking2) {
      // Perfect match
    } else if (drinking1.includes('rarely') && drinking2.includes('frequently')) {
      score -= 15;
    } else if (drinking2.includes('rarely') && drinking1.includes('frequently')) {
      score -= 15;
    } else {
      score -= 5;
    }
  }

  // Pets compatibility
  const pets1 = user1.preferences.petsOwned;
  const pets2 = user2.preferences.petsOwned;

  if (pets1 || pets2) {
    compatibilityFactors++;
    // If one has pets and the other doesn't want them, it's a major issue
    // For now, just having pets is neutral
  }

  return Math.max(0, score);
}

function calculateLifestyleScore(user1: User, user2: User): number {
  // This is a composite score based on overall lifestyle alignment
  // For now, it's based on occupation similarity
  let score = 50; // Base score

  if (user1.occupation === user2.occupation) {
    score += 30; // Same lifestyle (student vs professional)
  }

  // If both are students at same university
  if (
    user1.occupation === 'student' &&
    user2.occupation === 'student' &&
    user1.university === user2.university
  ) {
    score += 20;
  }

  return Math.min(100, score);
}

function generateMatchReasons(
  user1: User,
  user2: User,
  breakdown: MatchScore['breakdown']
): string[] {
  const reasons: string[] = [];

  // Cleanliness
  if (breakdown.cleanliness >= 80) {
    const clean1 = cleanlinessToNumber(user1.preferences.cleanliness);
    const clean2 = cleanlinessToNumber(user2.preferences.cleanliness);
    if (clean1 === clean2) {
      if (clean1 >= 4) {
        reasons.push('Both value a clean and organized space');
      } else {
        reasons.push('Both have a relaxed approach to cleanliness');
      }
    } else {
      reasons.push('Similar cleanliness standards');
    }
  }

  // Schedule
  if (breakdown.schedule >= 80) {
    const schedule1 = user1.preferences.sleepSchedule?.toLowerCase();
    const schedule2 = user2.preferences.sleepSchedule?.toLowerCase();
    if (schedule1 === schedule2) {
      if (schedule1 === 'early bird') {
        reasons.push('Both are early risers');
      } else if (schedule1 === 'night owl') {
        reasons.push('Both are night owls');
      } else {
        reasons.push('Compatible sleep schedules');
      }
    }
  }

  // Social/Guests
  if (breakdown.social >= 70) {
    const guests1 = user1.preferences.guests?.toLowerCase() || '';
    const guests2 = user2.preferences.guests?.toLowerCase() || '';
    if (guests1.includes('frequently') && guests2.includes('frequently')) {
      reasons.push('Both enjoy hosting guests');
    } else if (guests1.includes('rarely') && guests2.includes('rarely')) {
      reasons.push('Both prefer a quiet home');
    } else {
      reasons.push('Similar views on having guests over');
    }
  }

  // Budget
  if (breakdown.budget >= 70) {
    reasons.push('Budget ranges align well');
  }

  // Smoking
  const smoking1 = user1.preferences.smoking?.toLowerCase() || '';
  const smoking2 = user2.preferences.smoking?.toLowerCase() || '';
  if (smoking1.includes('non-smoker') && smoking2.includes('non-smoker')) {
    reasons.push('Both non-smokers');
  }

  // University
  if (
    user1.occupation === 'student' &&
    user2.occupation === 'student' &&
    user1.university === user2.university
  ) {
    reasons.push(`Both attend ${user1.university}`);
  }

  // Occupation
  if (user1.occupation === user2.occupation) {
    if (user1.occupation === 'student') {
      reasons.push('Both students - similar schedules');
    } else {
      reasons.push('Both working professionals');
    }
  }

  // Limit to top 5 reasons
  return reasons.slice(0, 5);
}

function identifyDealBreakers(user1: User, user2: User): string[] {
  const dealBreakers: string[] = [];

  // Smoking deal breaker
  const smoking1 = user1.preferences.smoking?.toLowerCase() || '';
  const smoking2 = user2.preferences.smoking?.toLowerCase() || '';
  if (smoking1.includes('non-smoker') && smoking2.includes('regular')) {
    dealBreakers.push('Smoking incompatibility');
  } else if (smoking2.includes('non-smoker') && smoking1.includes('regular')) {
    dealBreakers.push('Smoking incompatibility');
  }

  // Budget deal breaker (no overlap)
  const budget1 = user1.preferences.budget;
  const budget2 = user2.preferences.budget;
  if (budget1 && budget2) {
    if (budget1.max < budget2.min || budget2.max < budget1.min) {
      dealBreakers.push('Budget ranges don\'t overlap');
    }
  }

  // Schedule extreme mismatch
  const schedule1 = user1.preferences.sleepSchedule?.toLowerCase();
  const schedule2 = user2.preferences.sleepSchedule?.toLowerCase();
  if (
    (schedule1 === 'early bird' && schedule2 === 'night owl') ||
    (schedule1 === 'night owl' && schedule2 === 'early bird')
  ) {
    dealBreakers.push('Very different sleep schedules');
  }

  return dealBreakers;
}

/**
 * Get color class for compatibility badge based on score
 */
export function getCompatibilityColor(score: number): {
  bg: string;
  text: string;
  label: string;
} {
  if (score >= 90) {
    return {
      bg: 'bg-green-100',
      text: 'text-green-700',
      label: 'Excellent Match',
    };
  } else if (score >= 80) {
    return {
      bg: 'bg-green-50',
      text: 'text-green-600',
      label: 'Great Match',
    };
  } else if (score >= 70) {
    return {
      bg: 'bg-yellow-50',
      text: 'text-yellow-700',
      label: 'Good Match',
    };
  } else if (score >= 60) {
    return {
      bg: 'bg-orange-50',
      text: 'text-orange-600',
      label: 'Fair Match',
    };
  } else {
    return {
      bg: 'bg-gray-50',
      text: 'text-gray-600',
      label: 'Low Match',
    };
  }
}

/**
 * Get mock current user for demo purposes
 */
export function getMockCurrentUser(): User {
  return {
    id: 'current-user',
    name: 'You',
    age: 22,
    photos: [],
    bio: '',
    location: 'Manhattan',
    occupation: 'student',
    university: 'Columbia University',
    hasHousing: false,
    preferences: {
      cleanliness: 'very clean',
      sleepSchedule: 'Early Bird',
      guests: 'Occasionally welcome',
      budget: {
        min: 1200,
        max: 1800,
      },
      smoking: 'Non-smoker',
      drinking: 'Socially',
    },
  };
}
