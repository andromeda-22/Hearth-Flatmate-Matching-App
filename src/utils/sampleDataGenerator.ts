// Sample Data Generator Utility for Hearth
// Generates realistic, diverse flatmate profiles

export const FIRST_NAMES = {
  'She/Her': [
    'Emma', 'Olivia', 'Sophia', 'Isabella', 'Mia', 'Charlotte', 'Amelia', 'Harper', 'Evelyn', 'Abigail',
    'Priya', 'Aisha', 'Fatima', 'Zara', 'Aaliyah', 'Sana', 'Noor', 'Layla', 'Maya', 'Sofia',
    'Yuki', 'Sakura', 'Mei', 'Hina', 'Aiko', 'Luna', 'Elena', 'Camila', 'Maria', 'Isabella',
    'Chioma', 'Amara', 'Nia', 'Zuri', 'Imani', 'Asha', 'Leah', 'Hannah', 'Sarah', 'Rachel',
    'Jennifer', 'Jessica', 'Ashley', 'Michelle', 'Amanda', 'Stephanie', 'Nicole', 'Emily', 'Madison'
  ],
  'He/Him': [
    'Liam', 'Noah', 'Oliver', 'Elijah', 'James', 'William', 'Benjamin', 'Lucas', 'Henry', 'Alexander',
    'Arjun', 'Dev', 'Rohan', 'Aditya', 'Kabir', 'Ravi', 'Sanjay', 'Rahul', 'Vikram', 'Omar',
    'Ahmed', 'Hassan', 'Ali', 'Youssef', 'Khalid', 'Mohammed', 'Jin', 'Kenji', 'Hiro', 'Taro',
    'Diego', 'Carlos', 'Miguel', 'Luis', 'Antonio', 'Kwame', 'Kofi', 'Jabari', 'Marcus', 'Jamal',
    'David', 'Michael', 'Daniel', 'Matthew', 'Joshua', 'Christopher', 'Andrew', 'Joseph', 'Ryan'
  ],
  'They/Them': [
    'Alex', 'Jordan', 'Taylor', 'Casey', 'Morgan', 'Riley', 'Avery', 'Quinn', 'Sage', 'River',
    'Phoenix', 'Skylar', 'Rowan', 'Kai', 'Dakota', 'Finley', 'Addison', 'Blake'
  ]
};

export const LAST_NAMES = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez',
  'Patel', 'Kumar', 'Singh', 'Sharma', 'Gupta', 'Chen', 'Wang', 'Li', 'Zhang', 'Liu',
  'Kim', 'Park', 'Lee', 'Choi', 'Tanaka', 'Suzuki', 'Yamamoto', 'Sato', 'Hassan', 'Ahmed',
  'Cohen', 'Levy', 'Goldberg', 'Rosenberg', 'Nguyen', 'Tran', 'Le', 'Pham', 'Silva', 'Santos',
  'Rodriguez', 'Fernandez', 'Lopez', 'Gonzalez', 'Okonkwo', 'Adeyemi', 'Mensah', 'Nkrumah',
  'Anderson', 'Taylor', 'Thomas', 'Moore', 'Jackson', 'Martin', 'Thompson', 'White', 'Harris'
];

export const UNIVERSITIES = [
  'Columbia University', 'New York University', 'Hunter College', 'CUNY - City College',
  'CUNY - Baruch College', 'Parsons School of Design', 'Fashion Institute of Technology',
  'Fordham University', 'The New School', 'Pratt Institute', 'Cooper Union', 'Manhattan College',
  'St. John\'s University', 'Pace University', 'Brooklyn College', 'Cornell Tech'
];

export const MAJORS = {
  'Undergraduate': [
    'Computer Science', 'Business Administration', 'Psychology', 'Biology', 'Economics',
    'Political Science', 'Graphic Design', 'Marketing', 'Finance', 'English Literature',
    'Communications', 'Sociology', 'Mathematics', 'Chemistry', 'Art History',
    'Fashion Design', 'Architecture', 'Film & Media Studies', 'Music', 'Theater'
  ],
  'Graduate': [
    'MBA', 'Computer Science', 'Data Science', 'Public Health', 'Social Work',
    'Education', 'Psychology', 'Urban Planning', 'International Relations', 'Fine Arts',
    'Journalism', 'Architecture', 'Law', 'Public Policy', 'Biomedical Engineering'
  ],
  'Working Professional': [
    'Software Engineering', 'Product Management', 'Marketing', 'Finance', 'Consulting',
    'Design', 'Sales', 'Data Analytics', 'Human Resources', 'Operations', 'Nursing',
    'Teaching', 'Journalism', 'Architecture', 'Graphic Design'
  ]
};

export const NEIGHBORHOODS = [
  { name: 'Morningside Heights', weight: 15 },
  { name: 'Upper West Side', weight: 12 },
  { name: 'Harlem', weight: 10 },
  { name: 'East Village', weight: 8 },
  { name: 'Williamsburg', weight: 10 },
  { name: 'Astoria', weight: 8 },
  { name: 'Upper East Side', weight: 7 },
  { name: 'Washington Heights', weight: 6 },
  { name: 'Brooklyn Heights', weight: 8 },
  { name: 'Financial District', weight: 5 },
  { name: 'Midtown', weight: 5 },
  { name: 'Chelsea', weight: 3 },
  { name: 'Park Slope', weight: 3 }
];

export const HOBBIES = [
  'Gym/Fitness', 'Running', 'Yoga', 'Reading', 'Gaming', 'Music/Concerts', 
  'Cooking', 'Art/Design', 'Dance', 'Hiking', 'Photography', 'Content Creation',
  'Startups', 'Movies/TV', 'Traveling', 'Fashion', 'Writing', 'Sports',
  'Board Games', 'Thrifting', 'Clubbing', 'Volunteering', 'Meditation', 'Painting',
  'Rock Climbing', 'Cycling', 'Podcasts', 'Baking', 'Coffee Culture', 'Museums'
];

export const TRAIT_ICONS: Record<string, string> = {
  'Early Bird': '☀️',
  'Night Owl': '🌙',
  'Very Clean': '🧹',
  'Gym Enthusiast': '💪',
  'Plant Parent': '🌱',
  'Cook Enthusiast': '👨‍🍳',
  'Introvert': '📚',
  'Social Butterfly': '🦋',
  'Quiet Home': '🤫',
  'Party-Friendly': '🎉',
  'Dog Lover': '🐕',
  'Cat Person': '🐱',
  'Vegetarian': '🥗',
  'Vegan': '🌱',
  'Non-Smoker': '🚭',
  '420-Friendly': '🌿',
  'Coffee Addict': '☕',
  'Yoga Lover': '🧘',
  'Gamer': '🎮',
  'Creative': '🎨',
  'Tech Enthusiast': '💻',
  'Music Lover': '🎵',
  'Foodie': '🍜',
  'Minimalist': '✨',
  'Eco-Conscious': '♻️'
};

// Helper function to pick random item from array
export function randomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

// Helper function to pick multiple random items
export function randomItems<T>(arr: T[], count: number): T[] {
  const shuffled = [...arr].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

// Weighted random selection
export function weightedRandom<T extends { weight: number }>(items: T[]): T {
  const totalWeight = items.reduce((sum, item) => sum + item.weight, 0);
  let random = Math.random() * totalWeight;
  
  for (const item of items) {
    random -= item.weight;
    if (random <= 0) return item;
  }
  
  return items[0];
}

// Generate random number in range with normal distribution bias
export function randomInRange(min: number, max: number, bias: 'low' | 'mid' | 'high' = 'mid'): number {
  const random = Math.random();
  let biased = random;
  
  if (bias === 'low') {
    biased = Math.pow(random, 2); // Bias towards lower values
  } else if (bias === 'high') {
    biased = Math.sqrt(random); // Bias towards higher values
  }
  
  return Math.floor(biased * (max - min + 1)) + min;
}

// Generate age with realistic distribution
export function generateAge(): number {
  const rand = Math.random();
  if (rand < 0.1) return randomInRange(18, 19); // 10% 18-19
  if (rand < 0.6) return randomInRange(20, 23); // 50% 20-23
  if (rand < 0.85) return randomInRange(24, 26); // 25% 24-26
  return randomInRange(27, 30); // 15% 27-30
}

// Generate pronouns with distribution
export function generatePronouns(): string {
  const rand = Math.random();
  if (rand < 0.45) return 'She/Her';
  if (rand < 0.90) return 'He/Him';
  if (rand < 0.98) return 'They/Them';
  return randomItem(['She/They', 'He/They', 'Any pronouns']);
}

// Generate gender based on pronouns
export function generateGender(pronouns: string): string {
  if (pronouns === 'She/Her') return Math.random() < 0.95 ? 'Woman' : 'Non-binary';
  if (pronouns === 'He/Him') return Math.random() < 0.95 ? 'Man' : 'Non-binary';
  if (pronouns === 'They/Them') return Math.random() < 0.8 ? 'Non-binary' : randomItem(['Woman', 'Man', 'Genderqueer']);
  return 'Non-binary';
}

// Generate role with distribution
export function generateRole(): 'Undergraduate' | 'Graduate' | 'Working Professional' {
  const rand = Math.random();
  if (rand < 0.40) return 'Undergraduate';
  if (rand < 0.75) return 'Graduate';
  return 'Working Professional';
}

// Generate housing status
export function generateHousingStatus(): 'has-flat' | 'looking' | 'flexible' {
  const rand = Math.random();
  if (rand < 0.30) return 'has-flat';
  if (rand < 0.85) return 'looking';
  return 'flexible';
}

// Generate budget range
export function generateBudget(): { min: number; max: number } {
  const rand = Math.random();
  if (rand < 0.20) return { min: 800, max: 1200 };
  if (rand < 0.55) return { min: 1000, max: 1500 };
  if (rand < 0.80) return { min: 1200, max: 1800 };
  if (rand < 0.95) return { min: 1500, max: 2200 };
  return { min: 2000, max: 3000 };
}

// Generate cleanliness level (1-5)
export function generateCleanliness(): number {
  const rand = Math.random();
  if (rand < 0.05) return 1;
  if (rand < 0.20) return 2;
  if (rand < 0.60) return 3;
  if (rand < 0.90) return 4;
  return 5;
}

// Generate social energy level (1-5)
export function generateSocialEnergy(): number {
  const rand = Math.random();
  if (rand < 0.10) return 1;
  if (rand < 0.35) return 2;
  if (rand < 0.65) return 3;
  if (rand < 0.90) return 4;
  return 5;
}

// Generate schedule type
export function generateSchedule(): 'early-bird' | 'regular' | 'night-owl' {
  const rand = Math.random();
  if (rand < 0.25) return 'early-bird';
  if (rand < 0.75) return 'regular';
  return 'night-owl';
}

// Generate noise tolerance (1-5)
export function generateNoiseTolerance(): number {
  const rand = Math.random();
  if (rand < 0.12) return 1;
  if (rand < 0.40) return 2;
  if (rand < 0.75) return 3;
  if (rand < 0.95) return 4;
  return 5;
}

// Generate trait highlights based on profile data
export function generateTraitHighlights(profile: any): string[] {
  const traits: string[] = [];
  
  // Schedule-based traits
  if (profile.schedule === 'early-bird') traits.push('Early Bird ☀️');
  if (profile.schedule === 'night-owl') traits.push('Night Owl 🌙');
  
  // Cleanliness
  if (profile.cleanliness >= 4) traits.push('Very Clean 🧹');
  
  // Social energy
  if (profile.socialEnergy <= 2) traits.push('Introvert 📚');
  if (profile.socialEnergy >= 4) traits.push('Social Butterfly 🦋');
  
  // Noise
  if (profile.noiseTolerance <= 2) traits.push('Quiet Home 🤫');
  if (profile.noiseTolerance >= 4) traits.push('Party-Friendly 🎉');
  
  // Pets
  if (profile.pets === 'Have pet (cat)') traits.push('Cat Person 🐱');
  if (profile.pets === 'Have pet (dog)') traits.push('Dog Lover 🐕');
  if (profile.pets === 'No pets but love them') {
    if (Math.random() < 0.3) traits.push(Math.random() < 0.5 ? 'Dog Lover 🐕' : 'Cat Person 🐱');
  }
  
  // Diet
  if (profile.diet === 'Vegetarian') traits.push('Vegetarian 🥗');
  if (profile.diet === 'Vegan') traits.push('Vegan 🌱');
  
  // Smoking
  if (profile.smoking === 'Non-smoker') traits.push('Non-Smoker 🚭');
  
  // Hobbies-based
  if (profile.hobbies.includes('Gym/Fitness')) traits.push('Gym Enthusiast 💪');
  if (profile.hobbies.includes('Yoga')) traits.push('Yoga Lover 🧘');
  if (profile.hobbies.includes('Gaming')) traits.push('Gamer 🎮');
  if (profile.hobbies.includes('Art/Design') || profile.hobbies.includes('Painting')) traits.push('Creative 🎨');
  if (profile.hobbies.includes('Cooking')) traits.push('Cook Enthusiast 👨‍🍳');
  if (profile.hobbies.includes('Coffee Culture')) traits.push('Coffee Addict ☕');
  
  // Cooking frequency
  if (profile.cookingFrequency === 'Almost daily') traits.push('Foodie 🍜');
  
  // Return 2-4 random traits
  const shuffled = traits.sort(() => 0.5 - Math.random());
  return shuffled.slice(0, randomInRange(2, 4));
}

// Get profile photo URL (using diverse placeholder service)
export function getProfilePhotoUrl(seed: number, gender: string): string {
  // Using Dicebear for diverse, consistent avatars
  // Other options: UI Avatars, Boring Avatars, or actual photo services
  
  // Determine avatar style based on gender
  const styles = ['avataaars', 'big-smile', 'personas'];
  const style = randomItem(styles);
  
  return `https://api.dicebear.com/7.x/${style}/svg?seed=${seed}&backgroundColor=D96F4E,F5E6D3,FFFBF7`;
}
