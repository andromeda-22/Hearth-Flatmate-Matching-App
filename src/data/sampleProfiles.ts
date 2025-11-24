// 100 Realistic Sample Profiles for Hearth
import {
  FIRST_NAMES, LAST_NAMES, UNIVERSITIES, MAJORS, NEIGHBORHOODS, HOBBIES,
  randomItem, randomItems, weightedRandom, randomInRange,
  generateAge, generatePronouns, generateGender, generateRole,
  generateHousingStatus, generateBudget, generateCleanliness,
  generateSocialEnergy, generateSchedule, generateNoiseTolerance,
  generateTraitHighlights, getProfilePhotoUrl
} from '../utils/sampleDataGenerator';

export interface UserProfile {
  id: string;
  name: string;
  age: number;
  pronouns: string;
  gender: string;
  role: 'Undergraduate' | 'Graduate' | 'Working Professional';
  university?: string;
  program: string;
  graduationYear?: number;
  photo: string;
  housingStatus: 'has-flat' | 'looking' | 'flexible';
  neighborhood: string;
  budget: {
    min: number;
    max: number;
  };
  
  // Lifestyle preferences
  cleanliness: number; // 1-5
  socialEnergy: number; // 1-5
  schedule: 'early-bird' | 'regular' | 'night-owl';
  noiseTolerance: number; // 1-5
  cookingFrequency: string;
  
  // Preferences
  smoking: string;
  alcohol: string;
  pets: string;
  diet: string;
  hostingFrequency: string;
  guestPolicy: string;
  
  // Interests
  hobbies: string[];
  traitHighlights: string[];
  
  // Bio
  bio: string;
  
  // Verification & Safety
  emailVerified?: boolean;
  photoVerified?: boolean;
  verificationDate?: string;
  
  // Compatibility (calculated when needed)
  compatibilityScore?: number;
  matchReasons?: string[];
}

function generateBio(profile: Partial<UserProfile>): string {
  const templates = [
    `${profile.role === 'Working Professional' ? `${profile.program} professional` : `${profile.program} student`} looking for a friendly flatmate! I'm into ${profile.hobbies?.[0]?.toLowerCase()}, ${profile.hobbies?.[1]?.toLowerCase()}, and ${profile.hobbies?.[2]?.toLowerCase()}. ${profile.socialEnergy! >= 4 ? "Love having people over and exploring the city!" : "Value a peaceful home environment."} Let's chat!`,
    
    `Hey! I'm a ${profile.age}-year-old ${profile.role === 'Working Professional' ? 'working in ' + profile.program : profile.program + ' student'}. ${profile.housingStatus === 'has-flat' ? "I have a place and looking for a roommate!" : "Searching for the perfect living situation!"} I enjoy ${profile.hobbies?.[0]?.toLowerCase()} and ${profile.hobbies?.[1]?.toLowerCase()}. ${profile.cleanliness >= 4 ? "I keep things tidy and organized." : "Pretty laid-back about cleanliness."} ${profile.pets !== 'No pets, not interested' ? "Pet-friendly!" : ""}`,
    
    `${profile.program} ${profile.role === 'Undergraduate' ? 'undergrad' : profile.role === 'Graduate' ? 'grad student' : 'professional'}${profile.university && profile.role !== 'Working Professional' ? ' at ' + profile.university : ''}. Passionate about ${profile.hobbies?.[0]?.toLowerCase()} and ${profile.hobbies?.[1]?.toLowerCase()}. ${profile.schedule === 'early-bird' ? "Early riser who loves productive mornings!" : profile.schedule === 'night-owl' ? "Night owl here - do my best work after dark!" : "Flexible schedule, pretty adaptable!"} Looking for someone ${profile.socialEnergy >= 4 ? "social and fun" : "chill and respectful"} to share space with.`,
    
    `${profile.age} y/o ${profile.role === 'Working Professional' ? 'professional' : 'student'} who's ${profile.socialEnergy <= 2 ? "more on the introverted side" : profile.socialEnergy >= 4 ? "super social and outgoing" : "a good mix of social and chill"}. Love ${profile.hobbies?.[0]?.toLowerCase()}, ${profile.hobbies?.[1]?.toLowerCase()}, and ${profile.hobbies?.[2]?.toLowerCase()}. ${profile.cookingFrequency === 'Almost daily' || profile.cookingFrequency === '3-5 times/week' ? "I cook a lot and happy to share!" : "Usually order in or eat out."} ${profile.housingStatus === 'has-flat' ? "Have a great spot in " + profile.neighborhood + "!" : "Looking in " + profile.neighborhood + " area!"}`
  ];
  
  return randomItem(templates);
}

function generateSmokingPreference(): string {
  const rand = Math.random();
  if (rand < 0.75) return 'Non-smoker';
  if (rand < 0.90) return 'Occasional smoker';
  return 'Regular smoker';
}

function generateAlcoholPreference(): string {
  const rand = Math.random();
  if (rand < 0.20) return "Don't drink";
  if (rand < 0.75) return 'Occasional';
  return 'Social/Regular';
}

function generatePetsPreference(): string {
  const rand = Math.random();
  if (rand < 0.50) return 'No pets, not interested';
  if (rand < 0.80) return 'No pets but love them';
  if (rand < 0.90) return 'Have pet (cat)';
  if (rand < 0.98) return 'Have pet (dog)';
  return 'Allergic';
}

function generateDietPreference(): string {
  const rand = Math.random();
  if (rand < 0.50) return 'No restrictions';
  if (rand < 0.75) return 'Vegetarian';
  if (rand < 0.85) return 'Vegan';
  if (rand < 0.93) return 'Pescatarian';
  if (rand < 0.98) return 'Halal';
  return 'Kosher';
}

function generateCookingFrequency(): string {
  const rand = Math.random();
  if (rand < 0.20) return 'Rarely';
  if (rand < 0.45) return '1-2 times/week';
  if (rand < 0.85) return '3-5 times/week';
  return 'Almost daily';
}

function generateHostingFrequency(): string {
  const rand = Math.random();
  if (rand < 0.20) return 'Almost never';
  if (rand < 0.55) return 'Once a month';
  if (rand < 0.85) return '1-2 times/month';
  return 'Weekly or more';
}

function generateGuestPolicy(): string {
  const rand = Math.random();
  if (rand < 0.25) return 'Rarely have guests';
  if (rand < 0.80) return 'Occasional guests';
  return 'Frequent guests';
}

// Generate single profile
function generateProfile(index: number): UserProfile {
  const pronouns = generatePronouns();
  const gender = generateGender(pronouns);
  const age = generateAge();
  const role = generateRole();
  const housingStatus = generateHousingStatus();
  const neighborhood = weightedRandom(NEIGHBORHOODS).name;
  const budget = generateBudget();
  const cleanliness = generateCleanliness();
  const socialEnergy = generateSocialEnergy();
  const schedule = generateSchedule();
  const noiseTolerance = generateNoiseTolerance();
  const smoking = generateSmokingPreference();
  const alcohol = generateAlcoholPreference();
  const pets = generatePetsPreference();
  const diet = generateDietPreference();
  const cookingFrequency = generateCookingFrequency();
  const hostingFrequency = generateHostingFrequency();
  const guestPolicy = generateGuestPolicy();
  
  // Select name based on pronouns
  let firstName: string;
  if (pronouns === 'They/Them' || pronouns.includes('They')) {
    firstName = randomItem(FIRST_NAMES['They/Them']);
  } else if (pronouns.includes('She')) {
    firstName = randomItem(FIRST_NAMES['She/Her']);
  } else {
    firstName = randomItem(FIRST_NAMES['He/Him']);
  }
  
  const lastName = randomItem(LAST_NAMES);
  const name = `${firstName} ${lastName}`;
  
  // University and program
  let university = role !== 'Working Professional' ? randomItem(UNIVERSITIES) : undefined;
  const program = randomItem(MAJORS[role]);
  const graduationYear = role !== 'Working Professional' ? randomInRange(2025, 2028) : undefined;
  
  // Hobbies (3-6 per person)
  const hobbies = randomItems(HOBBIES, randomInRange(3, 6));
  
  // Build partial profile for bio generation
  const partialProfile = {
    age, role, program, university, housingStatus, neighborhood,
    cleanliness, socialEnergy, schedule, cookingFrequency, pets, hobbies
  };
  
  // Generate verification status (70% email verified, 50% photo verified)
  const emailVerified = Math.random() < 0.70;
  const photoVerified = emailVerified && Math.random() < 0.50; // Only verified if email is verified
  const verificationDate = emailVerified ? new Date(Date.now() - randomInRange(1, 90) * 24 * 60 * 60 * 1000).toISOString() : undefined;
  
  const profile: UserProfile = {
    id: `user-${index + 1}`,
    name,
    age,
    pronouns,
    gender,
    role,
    university,
    program,
    graduationYear,
    photo: getProfilePhotoUrl(index + 1, gender),
    housingStatus,
    neighborhood,
    budget,
    cleanliness,
    socialEnergy,
    schedule,
    noiseTolerance,
    cookingFrequency,
    smoking,
    alcohol,
    pets,
    diet,
    hostingFrequency,
    guestPolicy,
    hobbies,
    traitHighlights: [],
    bio: generateBio(partialProfile),
    emailVerified,
    photoVerified,
    verificationDate
  };
  
  // Generate trait highlights
  profile.traitHighlights = generateTraitHighlights(profile);
  
  return profile;
}

// Generate all 100 profiles
export const SAMPLE_PROFILES: UserProfile[] = Array.from({ length: 100 }, (_, i) => generateProfile(i));

// Export helper to get profiles
export function getSampleProfiles(): UserProfile[] {
  return SAMPLE_PROFILES;
}

// Get a specific profile by ID
export function getProfileById(id: string): UserProfile | undefined {
  return SAMPLE_PROFILES.find(p => p.id === id);
}

// Calculate compatibility score between two profiles
export function calculateCompatibility(profile1: UserProfile, profile2: UserProfile): {
  score: number;
  reasons: string[];
} {
  let score = 50; // Base score
  const reasons: string[] = [];
  
  // Cleanliness match (worth up to 15 points)
  const cleanlinessDiff = Math.abs(profile1.cleanliness - profile2.cleanliness);
  if (cleanlinessDiff === 0) {
    score += 15;
    reasons.push('Same cleanliness standards');
  } else if (cleanlinessDiff === 1) {
    score += 10;
    reasons.push('Similar cleanliness levels');
  } else if (cleanlinessDiff === 2) {
    score += 5;
  } else {
    score -= 5;
  }
  
  // Schedule alignment (worth up to 12 points)
  if (profile1.schedule === profile2.schedule) {
    score += 12;
    reasons.push(`Both ${profile1.schedule === 'early-bird' ? 'early birds' : profile1.schedule === 'night-owl' ? 'night owls' : 'have regular schedules'}`);
  } else if (
    (profile1.schedule === 'early-bird' && profile2.schedule === 'regular') ||
    (profile1.schedule === 'regular' && profile2.schedule === 'early-bird') ||
    (profile1.schedule === 'regular' && profile2.schedule === 'night-owl') ||
    (profile1.schedule === 'night-owl' && profile2.schedule === 'regular')
  ) {
    score += 6;
  } else {
    score -= 5;
  }
  
  // Social energy similarity (worth up to 10 points)
  const socialDiff = Math.abs(profile1.socialEnergy - profile2.socialEnergy);
  if (socialDiff <= 1) {
    score += 10;
    reasons.push('Similar social energy levels');
  } else if (socialDiff === 2) {
    score += 5;
  } else {
    score -= 3;
  }
  
  // Shared hobbies (worth up to 15 points)
  const sharedHobbies = profile1.hobbies.filter(h => profile2.hobbies.includes(h));
  if (sharedHobbies.length >= 3) {
    score += 15;
    reasons.push(`Share interest in ${sharedHobbies.slice(0, 2).join(', ')}`);
  } else if (sharedHobbies.length === 2) {
    score += 10;
    reasons.push(`Both enjoy ${sharedHobbies.join(' and ')}`);
  } else if (sharedHobbies.length === 1) {
    score += 5;
    reasons.push(`Both like ${sharedHobbies[0]}`);
  }
  
  // Budget overlap (worth up to 8 points)
  const budgetOverlap = Math.min(profile1.budget.max, profile2.budget.max) - 
                        Math.max(profile1.budget.min, profile2.budget.min);
  if (budgetOverlap >= 500) {
    score += 8;
    reasons.push('Compatible budget ranges');
  } else if (budgetOverlap >= 200) {
    score += 4;
  } else if (budgetOverlap < 0) {
    score -= 8;
  }
  
  // Neighborhood proximity (worth up to 5 points)
  if (profile1.neighborhood === profile2.neighborhood) {
    score += 5;
    reasons.push(`Both interested in ${profile1.neighborhood}`);
  }
  
  // Noise tolerance (worth up to 7 points)
  const noiseDiff = Math.abs(profile1.noiseTolerance - profile2.noiseTolerance);
  if (noiseDiff <= 1) {
    score += 7;
  } else if (noiseDiff === 2) {
    score += 3;
  } else {
    score -= 3;
  }
  
  // Smoking compatibility (dealbreaker check)
  if (profile1.smoking === 'Non-smoker' && profile2.smoking === 'Regular smoker') {
    score -= 15;
  } else if (profile1.smoking === 'Regular smoker' && profile2.smoking === 'Non-smoker') {
    score -= 15;
  }
  
  // Pet compatibility
  if (profile1.pets === 'Allergic' && (profile2.pets.includes('Have pet'))) {
    score -= 20;
  } else if (profile2.pets === 'Allergic' && (profile1.pets.includes('Have pet'))) {
    score -= 20;
  } else if (profile1.pets.includes('Have pet') && profile2.pets === 'No pets but love them') {
    score += 5;
    reasons.push('Pet-friendly match');
  } else if (profile2.pets.includes('Have pet') && profile1.pets === 'No pets but love them') {
    score += 5;
    reasons.push('Pet-friendly match');
  }
  
  // Diet compatibility bonus
  if (profile1.diet === profile2.diet && profile1.diet !== 'No restrictions') {
    score += 5;
    reasons.push(`Both follow ${profile1.diet} diet`);
  }
  
  // Ensure score is between 50 and 95
  score = Math.max(50, Math.min(95, score));
  
  // Keep only top 3-4 reasons
  const topReasons = reasons.slice(0, randomInRange(3, 4));
  
  return { score, reasons: topReasons };
}

// Get sorted profiles by compatibility with a given profile
export function getMatchesForProfile(profileId: string, limit: number = 50): UserProfile[] {
  const userProfile = getProfileById(profileId);
  if (!userProfile) return [];
  
  // Calculate compatibility for all other profiles
  const profilesWithScores = SAMPLE_PROFILES
    .filter(p => p.id !== profileId)
    .map(profile => {
      const { score, reasons } = calculateCompatibility(userProfile, profile);
      return {
        ...profile,
        compatibilityScore: score,
        matchReasons: reasons
      };
    });
  
  // Sort by compatibility score (descending) and return top matches
  return profilesWithScores
    .sort((a, b) => (b.compatibilityScore || 0) - (a.compatibilityScore || 0))
    .slice(0, limit);
}