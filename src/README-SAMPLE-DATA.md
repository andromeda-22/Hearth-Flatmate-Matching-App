# Hearth - Sample Profile Data Documentation

Your Hearth app now includes 100 realistic, diverse sample profiles to populate the matches page and demonstrate full app functionality!

## 📊 What's Been Generated

### Profile Statistics:
- **100 Total Profiles** representing students and young professionals
- **Diverse Demographics**: Mix of names from Indian, American, European, Asian, Middle Eastern, and African cultures
- **Age Range**: 18-30 (weighted towards 20-25)
- **Gender Distribution**:
  - She/Her: 45%
  - He/Him: 45%
  - They/Them: 8%
  - Other: 2%
- **Role Distribution**:
  - Undergraduate: 40%
  - Graduate: 35%
  - Working Professional: 25%

### Housing Status Distribution:
- 🏠 **Has Flat**: 30%
- 🔍 **Looking**: 55%
- 🤝 **Flexible**: 15%

### Location Coverage (NYC-focused):
Profiles distributed across realistic NYC neighborhoods including:
- Morningside Heights (15%)
- Upper West Side (12%)
- Williamsburg (10%)
- Harlem (10%)
- East Village, Astoria, Upper East Side, and more

### Budget Ranges:
- $800-1,200: 20%
- $1,000-1,500: 35%
- $1,200-1,800: 25%
- $1,500-2,200: 15%
- $2,000-3,000: 5%

## 🎯 Profile Data Structure

Each profile includes:

### Basic Info:
- Full name (culturally diverse)
- Age
- Pronouns (She/Her, He/Him, They/Them, etc.)
- Gender
- Role (Student or Professional)
- University (Columbia, NYU, Hunter, CUNY, etc.)
- Program/Major
- Graduation year

### Lifestyle Preferences:
- **Cleanliness**: 1-5 scale (normally distributed)
- **Social Energy**: 1-5 scale (introverted to extroverted)
- **Schedule**: Early bird, Regular, or Night owl
- **Noise Tolerance**: 1-5 scale
- **Cooking Frequency**: Rarely to Almost daily

### Personal Preferences:
- **Smoking**: Non-smoker (75%), Occasional (15%), Regular (10%)
- **Alcohol**: Don't drink (20%), Occasional (55%), Social/Regular (25%)
- **Pets**: Various preferences including allergies
- **Diet**: No restrictions, Vegetarian, Vegan, Pescatarian, Halal, etc.
- **Hosting Frequency**: Almost never to Weekly or more
- **Guest Policy**: Rarely to Frequent

### Interests:
- **3-6 Hobbies** from 30+ options including:
  - Gym/Fitness, Running, Yoga
  - Reading, Gaming, Music/Concerts
  - Cooking, Art/Design, Photography
  - And many more

### Trait Highlights:
- 2-4 distinctive traits like:
  - Early Bird ☀️, Night Owl 🌙
  - Very Clean 🧹, Gym Enthusiast 💪
  - Social Butterfly 🦋, Introvert 📚
  - Dog Lover 🐕, Cat Person 🐱
  - Vegetarian 🥗, Yoga Lover 🧘
  - And 20+ more

### Profile Bio:
- Personalized bio based on profile characteristics
- 2-3 sentences describing lifestyle, interests, and what they're looking for

## 🧮 Compatibility Algorithm

Profiles include a sophisticated compatibility scoring system:

### Scoring Factors (0-95%):
1. **Cleanliness Match** (up to 15 points)
   - Exact match: +15
   - 1 level difference: +10
   - 2+ levels: -5

2. **Schedule Alignment** (up to 12 points)
   - Same schedule: +12
   - Compatible schedules: +6
   - Opposite schedules: -5

3. **Social Energy** (up to 10 points)
   - Similar levels: +10
   - Moderate difference: +5
   - Large difference: -3

4. **Shared Hobbies** (up to 15 points)
   - 3+ shared: +15
   - 2 shared: +10
   - 1 shared: +5

5. **Budget Overlap** (up to 8 points)
   - Large overlap ($500+): +8
   - Some overlap ($200+): +4
   - No overlap: -8

6. **Neighborhood** (up to 5 points)
   - Same neighborhood: +5

7. **Noise Tolerance** (up to 7 points)
   - Similar levels: +7

### Dealbreakers:
- **Smoking incompatibility**: -15
- **Pet allergies with pet owners**: -20

### Match Reasons:
Each match includes 3-4 specific reasons like:
- "Same cleanliness standards"
- "Both early birds"
- "Share interest in Yoga, Cooking"
- "Compatible budget ranges"
- "Both interested in Upper West Side"
- "Pet-friendly match"

## 🖼️ Profile Photos

Profiles use the DiceBear avatar service for diverse, consistent avatars:
- Generated based on seed (profile ID)
- Multiple styles for variety
- Graceful fallback to initials if images fail
- Consistent across all views

## 📱 How It Works in the App

### Automatic Integration:
The sample profiles are automatically loaded when:
1. User is not authenticated
2. No real matches exist in the backend
3. Backend API fails or returns empty results

### Matches Page:
- Displays top 50 matches sorted by compatibility score
- Shows compatibility percentage (50-95%)
- Displays housing status badge
- Shows budget range and neighborhood
- Lists trait highlights

### Match Detail Page:
- Full profile information
- Detailed compatibility breakdown
- Housing details (for those with flats)
- Expandable preference sections
- All lifestyle, social, and dietary information

## 🛠️ Viewing Sample Profiles

### Development Viewer:
Navigate to `/sample-profiles-viewer.html` to:
- View all 100 profiles in a grid
- Filter by housing status, role, or neighborhood
- Search by name, program, or hobbies
- See detailed statistics
- Export all profiles to JSON

### In Console:
```javascript
import { SAMPLE_PROFILES, getMatchesForProfile, calculateCompatibility } from './data/sampleProfiles';

// View all profiles
console.log(SAMPLE_PROFILES);

// Get matches for a specific profile
const matches = getMatchesForProfile('user-1', 20);
console.log(matches);

// Calculate compatibility between two profiles
const compat = calculateCompatibility(SAMPLE_PROFILES[0], SAMPLE_PROFILES[1]);
console.log(compat); // { score: 78, reasons: [...] }
```

## 🎨 Customization

### Generate More Profiles:
Edit `/data/sampleProfiles.ts`:
```typescript
// Change from 100 to any number
export const SAMPLE_PROFILES: UserProfile[] = 
  Array.from({ length: 200 }, (_, i) => generateProfile(i));
```

### Adjust Distributions:
Edit `/utils/sampleDataGenerator.ts` to change:
- Age distribution
- Gender/pronoun ratios
- Budget ranges
- Neighborhood weights
- Cleanliness/social energy distributions

### Add New Neighborhoods:
```typescript
export const NEIGHBORHOODS = [
  { name: 'Your Neighborhood', weight: 10 },
  // ... existing neighborhoods
];
```

### Add New Hobbies:
```typescript
export const HOBBIES = [
  'Your Hobby',
  // ... existing hobbies
];
```

### Add New Traits:
```typescript
export const TRAIT_ICONS: Record<string, string> = {
  'Your Trait': '🎯',
  // ... existing traits
};
```

## 📊 Data Quality

### Realistic Distribution:
- Age follows normal distribution centered on 22-23
- Cleanliness and social energy follow bell curves
- Budget ranges reflect NYC reality
- Names are culturally diverse and appropriate

### Consistency:
- Bios match profile characteristics
- Trait highlights match preferences
- Compatibility scores are calculated consistently
- All data is type-safe with TypeScript

### Variety:
- No two profiles are exactly alike
- Wide range of universities and programs
- Diverse mix of hobbies and interests
- Multiple dietary restrictions and preferences

## 🚀 Performance

- Profiles generated once at import
- Compatibility calculated on-demand
- Efficient filtering and sorting
- Minimal impact on app load time

## 🔍 Testing

Use sample profiles to test:
- Match list scrolling and rendering
- Compatibility score display
- Filter functionality
- Match detail pages
- Search and sorting
- Message flows with different profiles

## 📝 Example Profile

```json
{
  "id": "user-42",
  "name": "Priya Sharma",
  "age": 23,
  "pronouns": "She/Her",
  "gender": "Woman",
  "role": "Graduate",
  "university": "Columbia University",
  "program": "Public Health",
  "graduationYear": 2026,
  "housingStatus": "looking",
  "neighborhood": "Morningside Heights",
  "budget": { "min": 1200, "max": 1800 },
  "cleanliness": 4,
  "socialEnergy": 3,
  "schedule": "regular",
  "noiseTolerance": 3,
  "cookingFrequency": "3-5 times/week",
  "smoking": "Non-smoker",
  "alcohol": "Occasional",
  "pets": "No pets but love them",
  "diet": "Vegetarian",
  "hobbies": ["Yoga", "Cooking", "Reading", "Hiking"],
  "traitHighlights": ["Very Clean 🧹", "Yoga Lover 🧘", "Vegetarian 🥗", "Cook Enthusiast 👨‍🍳"],
  "bio": "Public Health grad student at Columbia University. Passionate about yoga and cooking. Regular schedule, pretty adaptable! Looking for someone chill and respectful to share space with.",
  "compatibilityScore": 87,
  "matchReasons": ["Similar cleanliness levels", "Both have regular schedules", "Share interest in Yoga, Cooking"]
}
```

## 🎯 Next Steps

- Profiles are ready to use!
- Navigate to matches page to see them in action
- Click any profile to view detailed compatibility
- Use the sample-profiles-viewer to explore all profiles
- Customize as needed for your specific requirements

---

**Congratulations! 🎉** Your Hearth app now has 100 realistic user profiles ready for testing and demonstration!
