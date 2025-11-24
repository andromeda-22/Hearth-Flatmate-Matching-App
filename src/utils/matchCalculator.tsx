// Match calculation utility for compatibility scoring

export interface MatchBreakdown {
  lifestyle: number;
  interests: number;
  preferences: number;
  demographics: number;
  location: number;
}

export function calculateMatchBreakdown(user1: any, user2: any): MatchBreakdown {
  const p1 = user1.preferences || {};
  const p2 = user2.preferences || {};
  
  const breakdown: MatchBreakdown = {
    lifestyle: 0,
    interests: 0,
    preferences: 0,
    demographics: 0,
    location: 0,
  };
  
  // Lifestyle compatibility (20 points)
  let lifestyleTotal = 0;
  let lifestyleCount = 0;
  
  if (p1.sleepSchedule && p2.sleepSchedule) {
    lifestyleTotal += p1.sleepSchedule === p2.sleepSchedule ? 7 : 0;
    lifestyleCount += 7;
  }
  
  if (p1.cleanliness && p2.cleanliness) {
    const cleanlinessMatch = {
      'Very tidy': { 'Very tidy': 1, 'Moderately tidy': 0.7, 'Relaxed': 0.3 },
      'Moderately tidy': { 'Very tidy': 0.7, 'Moderately tidy': 1, 'Relaxed': 0.7 },
      'Relaxed': { 'Very tidy': 0.3, 'Moderately tidy': 0.7, 'Relaxed': 1 },
    };
    lifestyleTotal += (cleanlinessMatch[p1.cleanliness]?.[p2.cleanliness] || 0.5) * 8;
    lifestyleCount += 8;
  }
  
  if (p1.socialLevel && p2.socialLevel) {
    lifestyleTotal += p1.socialLevel === p2.socialLevel ? 5 : 0;
    lifestyleCount += 5;
  }
  
  breakdown.lifestyle = lifestyleCount > 0 ? Math.round((lifestyleTotal / lifestyleCount) * 100) : 0;
  
  // Shared interests (20 points)
  if (p1.interests && p2.interests && Array.isArray(p1.interests) && Array.isArray(p2.interests)) {
    const interests1 = new Set(p1.interests);
    const interests2 = new Set(p2.interests);
    const common = [...interests1].filter(i => interests2.has(i)).length;
    const total = new Set([...interests1, ...interests2]).size;
    breakdown.interests = total > 0 ? Math.round((common / total) * 100) : 0;
  }
  
  // Preferences compatibility (30 points)
  let preferencesTotal = 0;
  let preferencesCount = 0;
  
  // Smoking
  if (p1.smoking && p2.smoking) {
    if ((p1.smoking === 'No' && p2.smoking === 'No') || 
        (p1.smoking === 'Yes' && p2.smoking === 'Yes')) {
      preferencesTotal += 10;
    } else if (p1.smoking === 'Outside only' || p2.smoking === 'Outside only') {
      preferencesTotal += 6;
    }
    preferencesCount += 10;
  }
  
  // Pets
  if (p1.pets && p2.pets) {
    if (p1.pets === p2.pets) preferencesTotal += 10;
    else if ((p1.pets === 'No' && p2.pets === 'Yes') || (p1.pets === 'Yes' && p2.pets === 'No')) {
      preferencesTotal += 0;
    } else {
      preferencesTotal += 5;
    }
    preferencesCount += 10;
  }
  
  // Guests
  if (p1.guests && p2.guests) {
    if (p1.guests === p2.guests) preferencesTotal += 10;
    else if ((p1.guests === 'Sometimes' || p2.guests === 'Sometimes')) preferencesTotal += 6;
    preferencesCount += 10;
  }
  
  breakdown.preferences = preferencesCount > 0 ? Math.round((preferencesTotal / preferencesCount) * 100) : 0;
  
  // Demographics (15 points)
  let demographicsTotal = 0;
  let demographicsCount = 0;
  
  // Gender preference
  if (p1.gender && p2.genderPreference) {
    if (p2.genderPreference === 'No preference' || p2.genderPreference === p1.gender) {
      demographicsTotal += 5;
    }
    demographicsCount += 5;
  }
  if (p2.gender && p1.genderPreference) {
    if (p1.genderPreference === 'No preference' || p1.genderPreference === p2.gender) {
      demographicsTotal += 5;
    }
    demographicsCount += 5;
  }
  
  // Age compatibility
  if (p1.age && p2.age) {
    const ageDiff = Math.abs(p1.age - p2.age);
    if (ageDiff <= 3) demographicsTotal += 5;
    else if (ageDiff <= 5) demographicsTotal += 3.5;
    else if (ageDiff <= 8) demographicsTotal += 2;
    demographicsCount += 5;
  }
  
  breakdown.demographics = demographicsCount > 0 ? Math.round((demographicsTotal / demographicsCount) * 100) : 0;
  
  // Location (15 points)
  let locationTotal = 0;
  let locationCount = 0;
  
  // Budget compatibility
  if (p1.budgetMin && p1.budgetMax && p2.budgetMin && p2.budgetMax) {
    const overlap = Math.max(0, Math.min(p1.budgetMax, p2.budgetMax) - Math.max(p1.budgetMin, p2.budgetMin));
    const range = Math.max(p1.budgetMax - p1.budgetMin, p2.budgetMax - p2.budgetMin);
    if (range > 0) {
      locationTotal += (overlap / range) * 10;
    }
    locationCount += 10;
  }
  
  // City match
  if (p1.city && p2.city) {
    if (p1.city.toLowerCase() === p2.city.toLowerCase()) locationTotal += 5;
    locationCount += 5;
  }
  
  breakdown.location = locationCount > 0 ? Math.round((locationTotal / locationCount) * 100) : 0;
  
  return breakdown;
}

export function calculateOverallCompatibility(breakdown: MatchBreakdown): number {
  // Weighted average
  const weights = {
    lifestyle: 0.2,
    interests: 0.2,
    preferences: 0.3,
    demographics: 0.15,
    location: 0.15,
  };
  
  const score = 
    breakdown.lifestyle * weights.lifestyle +
    breakdown.interests * weights.interests +
    breakdown.preferences * weights.preferences +
    breakdown.demographics * weights.demographics +
    breakdown.location * weights.location;
  
  return Math.round(score);
}

export function getCompatibilityLabel(score: number): string {
  if (score >= 90) return 'Excellent Match';
  if (score >= 80) return 'Great Match';
  if (score >= 70) return 'Good Match';
  if (score >= 60) return 'Fair Match';
  return 'Low Match';
}

export function getCompatibilityColor(score: number): string {
  if (score >= 80) return 'var(--primary-terracotta)';
  if (score >= 70) return 'var(--secondary-clay)';
  if (score >= 60) return '#D4A574';
  return '#999';
}
