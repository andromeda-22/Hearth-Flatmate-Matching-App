export interface HousingListing {
  id: string;
  title: string;
  address: string;
  neighborhood: string;
  borough: 'Manhattan' | 'Brooklyn' | 'Queens' | 'Bronx' | 'Staten Island';
  coordinates: {
    lat: number;
    lng: number;
  };
  rent: number;
  bedrooms: number;
  bathrooms: number;
  availableRooms: number;
  availableFrom: string;
  leaseLength: '6 months' | '12 months' | 'Flexible';
  photos: string[];
  amenities: string[];
  utilities: 'included' | 'not included' | 'partially included';
  furnished: boolean;
  petsAllowed: boolean;
  smokingAllowed: boolean;
  description: string;
  postedBy: string; // User ID
  postedDate: string;
  hasHousing: boolean;
  lookingForRoommates: number; // How many roommates needed
}

// NYC Neighborhoods with realistic coordinates
const nycNeighborhoods = [
  // Manhattan
  { name: 'Upper West Side', borough: 'Manhattan' as const, lat: 40.7870, lng: -73.9754 },
  { name: 'Upper East Side', borough: 'Manhattan' as const, lat: 40.7736, lng: -73.9566 },
  { name: 'Midtown', borough: 'Manhattan' as const, lat: 40.7549, lng: -73.9840 },
  { name: 'Chelsea', borough: 'Manhattan' as const, lat: 40.7465, lng: -74.0014 },
  { name: 'Greenwich Village', borough: 'Manhattan' as const, lat: 40.7336, lng: -74.0027 },
  { name: 'East Village', borough: 'Manhattan' as const, lat: 40.7265, lng: -73.9815 },
  { name: 'Lower East Side', borough: 'Manhattan' as const, lat: 40.7153, lng: -73.9874 },
  { name: 'Financial District', borough: 'Manhattan' as const, lat: 40.7074, lng: -74.0113 },
  { name: 'Tribeca', borough: 'Manhattan' as const, lat: 40.7163, lng: -74.0086 },
  { name: 'SoHo', borough: 'Manhattan' as const, lat: 40.7233, lng: -74.0030 },
  { name: 'Hell\'s Kitchen', borough: 'Manhattan' as const, lat: 40.7638, lng: -73.9918 },
  { name: 'Harlem', borough: 'Manhattan' as const, lat: 40.8116, lng: -73.9465 },
  { name: 'Washington Heights', borough: 'Manhattan' as const, lat: 40.8501, lng: -73.9355 },
  
  // Brooklyn
  { name: 'Williamsburg', borough: 'Brooklyn' as const, lat: 40.7081, lng: -73.9571 },
  { name: 'Park Slope', borough: 'Brooklyn' as const, lat: 40.6710, lng: -73.9778 },
  { name: 'Brooklyn Heights', borough: 'Brooklyn' as const, lat: 40.6958, lng: -73.9936 },
  { name: 'DUMBO', borough: 'Brooklyn' as const, lat: 40.7033, lng: -73.9888 },
  { name: 'Bushwick', borough: 'Brooklyn' as const, lat: 40.6942, lng: -73.9210 },
  { name: 'Bedford-Stuyvesant', borough: 'Brooklyn' as const, lat: 40.6872, lng: -73.9418 },
  { name: 'Crown Heights', borough: 'Brooklyn' as const, lat: 40.6685, lng: -73.9420 },
  { name: 'Prospect Heights', borough: 'Brooklyn' as const, lat: 40.6779, lng: -73.9691 },
  { name: 'Fort Greene', borough: 'Brooklyn' as const, lat: 40.6897, lng: -73.9737 },
  { name: 'Cobble Hill', borough: 'Brooklyn' as const, lat: 40.6879, lng: -73.9965 },
  { name: 'Carroll Gardens', borough: 'Brooklyn' as const, lat: 40.6796, lng: -73.9993 },
  { name: 'Red Hook', borough: 'Brooklyn' as const, lat: 40.6764, lng: -74.0089 },
  { name: 'Sunset Park', borough: 'Brooklyn' as const, lat: 40.6453, lng: -74.0156 },
  { name: 'Bay Ridge', borough: 'Brooklyn' as const, lat: 40.6350, lng: -74.0269 },
  
  // Queens
  { name: 'Astoria', borough: 'Queens' as const, lat: 40.7644, lng: -73.9235 },
  { name: 'Long Island City', borough: 'Queens' as const, lat: 40.7447, lng: -73.9485 },
  { name: 'Sunnyside', borough: 'Queens' as const, lat: 40.7433, lng: -73.9196 },
  { name: 'Forest Hills', borough: 'Queens' as const, lat: 40.7185, lng: -73.8448 },
  { name: 'Flushing', borough: 'Queens' as const, lat: 40.7675, lng: -73.8333 },
  { name: 'Jackson Heights', borough: 'Queens' as const, lat: 40.7557, lng: -73.8831 },
  { name: 'Ridgewood', borough: 'Queens' as const, lat: 40.7006, lng: -73.9020 },
  { name: 'Elmhurst', borough: 'Queens' as const, lat: 40.7362, lng: -73.8779 },
  
  // Bronx
  { name: 'Riverdale', borough: 'Bronx' as const, lat: 40.8908, lng: -73.9085 },
  { name: 'Fordham', borough: 'Bronx' as const, lat: 40.8621, lng: -73.8978 },
  { name: 'Pelham Bay', borough: 'Bronx' as const, lat: 40.8526, lng: -73.8276 },
  { name: 'Kingsbridge', borough: 'Bronx' as const, lat: 40.8783, lng: -73.9043 },
  
  // Staten Island
  { name: 'St. George', borough: 'Staten Island' as const, lat: 40.6437, lng: -74.0773 },
  { name: 'Stapleton', borough: 'Staten Island' as const, lat: 40.6267, lng: -74.0776 },
];

const streetNames = [
  'Broadway', 'Park Ave', 'Madison Ave', '5th Ave', 'Lexington Ave', 
  'Amsterdam Ave', 'Columbus Ave', 'West End Ave', 'Riverside Dr',
  'Canal St', 'Houston St', 'Bleecker St', 'Spring St', 'Prince St',
  'Bedford Ave', 'Metropolitan Ave', 'Grand St', 'Lorimer St',
  'Franklin St', 'Myrtle Ave', 'Nostrand Ave', 'Atlantic Ave'
];

const amenitiesList = [
  'Laundry in building',
  'Dishwasher',
  'Doorman',
  'Elevator',
  'Gym',
  'Roof deck',
  'Parking',
  'Bike storage',
  'Package room',
  'Central AC',
  'Hardwood floors',
  'Exposed brick',
  'High ceilings',
  'Natural light',
  'Updated kitchen',
  'Granite countertops',
  'Stainless steel appliances',
  'Walk-in closet',
  'Balcony',
  'Patio',
  'Garden access',
  'Storage',
  'Pet-friendly',
  'Washer/Dryer in unit',
  'Concierge'
];

// Import user data to assign listings to users
import { users } from './users';

function generateStreetAddress(neighborhood: string): string {
  const streetNumber = Math.floor(Math.random() * 999) + 1;
  const street = streetNames[Math.floor(Math.random() * streetNames.length)];
  return `${streetNumber} ${street}`;
}

function getRandomAmenities(): string[] {
  const count = Math.floor(Math.random() * 8) + 4; // 4-12 amenities
  const shuffled = [...amenitiesList].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

function generateDescription(listing: Partial<HousingListing>): string {
  const templates = [
    `Beautiful ${listing.bedrooms}-bedroom apartment in ${listing.neighborhood}! Perfect for ${listing.lookingForRoommates} roommate${listing.lookingForRoommates! > 1 ? 's' : ''}. ${listing.furnished ? 'Fully furnished' : 'Unfurnished'} with great natural light and modern finishes.`,
    `Spacious ${listing.bedrooms}BR/${listing.bathrooms}BA in the heart of ${listing.neighborhood}. Looking for ${listing.lookingForRoommates} clean and responsible roommate${listing.lookingForRoommates! > 1 ? 's' : ''} to share this amazing space. ${listing.petsAllowed ? 'Pets welcome!' : ''}`,
    `Newly renovated ${listing.bedrooms}-bedroom in ${listing.neighborhood}. ${listing.utilities === 'included' ? 'All utilities included!' : 'Utilities separate.'} Available ${listing.availableFrom}. Great location near subway and amenities.`,
    `Charming apartment with ${listing.bedrooms} bedrooms in ${listing.neighborhood}. Seeking ${listing.lookingForRoommates} roommate${listing.lookingForRoommates! > 1 ? 's' : ''} who are clean, respectful, and easy-going. ${listing.furnished ? 'Common areas furnished.' : ''}`,
    `Amazing ${listing.bedrooms}BR apartment in prime ${listing.neighborhood} location! ${listing.availableRooms} room${listing.availableRooms! > 1 ? 's' : ''} available. Perfect for young professionals or students. ${listing.petsAllowed ? 'Pet-friendly building!' : ''}`
  ];
  return templates[Math.floor(Math.random() * templates.length)];
}

function getRandomDate(daysFromNow: number, rangeDays: number): string {
  const date = new Date();
  date.setDate(date.getDate() + daysFromNow + Math.floor(Math.random() * rangeDays));
  return date.toISOString().split('T')[0];
}

// Generate 100 housing listings
export const housingListings: HousingListing[] = Array.from({ length: 100 }, (_, i) => {
  const neighborhood = nycNeighborhoods[Math.floor(Math.random() * nycNeighborhoods.length)];
  const bedrooms = [2, 2, 3, 3, 3, 4, 4, 5][Math.floor(Math.random() * 8)]; // More 2-4 BR
  const bathrooms = bedrooms === 2 ? (Math.random() > 0.5 ? 1 : 2) : 
                     bedrooms === 3 ? (Math.random() > 0.3 ? 2 : 1) :
                     Math.ceil(bedrooms / 2);
  const availableRooms = Math.floor(Math.random() * (bedrooms - 1)) + 1; // At least 1 room available
  const lookingForRoommates = availableRooms;
  
  // Rent varies by borough and bedrooms
  const baseRent = neighborhood.borough === 'Manhattan' ? 4500 :
                   neighborhood.borough === 'Brooklyn' ? 3500 :
                   neighborhood.borough === 'Queens' ? 2800 :
                   2500;
  const rent = Math.floor((baseRent + (bedrooms - 2) * 600) * (0.85 + Math.random() * 0.3) / 100) * 100;
  
  const furnished = Math.random() > 0.7;
  const petsAllowed = Math.random() > 0.5;
  const smokingAllowed = Math.random() > 0.8;
  const utilities: 'included' | 'not included' | 'partially included' = 
    Math.random() > 0.7 ? 'included' : Math.random() > 0.5 ? 'partially included' : 'not included';
  const leaseLength: '6 months' | '12 months' | 'Flexible' = 
    Math.random() > 0.7 ? '6 months' : Math.random() > 0.5 ? 'Flexible' : '12 months';
  
  // Slight coordinate variation within neighborhood
  const coordinates = {
    lat: neighborhood.lat + (Math.random() - 0.5) * 0.02,
    lng: neighborhood.lng + (Math.random() - 0.5) * 0.02
  };
  
  // Assign to random user with hasHousing = true
  const usersWithHousing = users?.filter(u => u.hasHousing) || [];
  const postedBy = usersWithHousing.length > 0 
    ? usersWithHousing[Math.floor(Math.random() * usersWithHousing.length)]?.id 
    : `user-${Math.floor(Math.random() * 100) + 1}`;
  
  const listing: Partial<HousingListing> = {
    id: `listing-${i + 1}`,
    neighborhood: neighborhood.name,
    borough: neighborhood.borough,
    bedrooms,
    bathrooms,
    availableRooms,
    lookingForRoommates,
    furnished,
    petsAllowed,
    utilities,
    rent,
    availableFrom: getRandomDate(0, 120), // Available within next 4 months
  };
  
  return {
    ...listing,
    title: `${bedrooms}BR/${bathrooms}BA in ${neighborhood.name}`,
    address: generateStreetAddress(neighborhood.name),
    coordinates,
    availableFrom: listing.availableFrom!,
    leaseLength,
    photos: [
      `https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80`, // Living room
      `https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80`, // Bedroom
      `https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80`, // Kitchen
      `https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80`, // Bathroom
    ],
    amenities: getRandomAmenities(),
    utilities,
    furnished: furnished,
    petsAllowed,
    smokingAllowed,
    description: '',
    postedBy,
    postedDate: getRandomDate(-30, 30), // Posted within last month
    hasHousing: true,
    lookingForRoommates,
  } as HousingListing;
}).map(listing => ({
  ...listing,
  description: generateDescription(listing)
}));