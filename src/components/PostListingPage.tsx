import React, { useState } from 'react';
import { HearthHeader } from './HearthHeader';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { 
  Home, DollarSign, Bed, Bath, MapPin, Image as ImageIcon, 
  CheckCircle, ChevronRight, ChevronLeft, Navigation 
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { SimpleMapPicker } from './SimpleMapPicker';

interface PostListingPageProps {
  onBack: () => void;
  onComplete: (listing: NewListing) => void;
}

export interface NewListing {
  // Step 1: Basic Info
  title: string;
  rent: number;
  bedrooms: number;
  bathrooms: number;
  
  // Step 2: Location
  address: string;
  neighborhood: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  
  // Step 3: Photos
  photos: string[];
  
  // Step 4: Details
  amenities: string[];
  utilities: string;
  petsAllowed: boolean;
  furnished: boolean;
  smokingAllowed: boolean;
  leaseLength: string;
  availableDate: string;
  description: string;
}

export function PostListingPage({ onBack, onComplete }: PostListingPageProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 5;

  const [listing, setListing] = useState<Partial<NewListing>>({
    title: '',
    rent: 0,
    bedrooms: 1,
    bathrooms: 1,
    address: '',
    neighborhood: '',
    coordinates: { lat: 40.7580, lng: -73.9855 }, // Default to Manhattan
    photos: [],
    amenities: [],
    utilities: 'included',
    petsAllowed: false,
    furnished: false,
    smokingAllowed: false,
    leaseLength: '12 months',
    availableDate: '',
    description: '',
  });

  const updateListing = (updates: Partial<NewListing>) => {
    setListing(prev => ({ ...prev, ...updates }));
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return listing.title && listing.rent && listing.rent > 0;
      case 2:
        return listing.address && listing.neighborhood;
      case 3:
        return listing.photos && listing.photos.length > 0;
      case 4:
        return listing.description && listing.availableDate;
      case 5:
        return true;
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    } else {
      onBack();
    }
  };

  const handlePublish = () => {
    if (canProceed()) {
      onComplete(listing as NewListing);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--background-cream)]">
      <HearthHeader 
        title="Post Your Listing" 
        onBack={handleBack}
        showBackButton={true}
      />

      {/* Progress Bar */}
      <div className="px-6 py-4 bg-white border-b border-[var(--border-light)]">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-[var(--text-secondary)]">Step {currentStep} of {totalSteps}</span>
          <span className="text-sm text-[var(--primary-terracotta)]">{Math.round((currentStep / totalSteps) * 100)}%</span>
        </div>
        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-[var(--primary-terracotta)] transition-all duration-300"
            style={{ width: `${(currentStep / totalSteps) * 100}%` }}
          />
        </div>
        <div className="flex items-center justify-between mt-3 text-xs text-[var(--text-secondary)]">
          <span className={currentStep >= 1 ? 'text-[var(--primary-terracotta)]' : ''}>Basic</span>
          <span className={currentStep >= 2 ? 'text-[var(--primary-terracotta)]' : ''}>Location</span>
          <span className={currentStep >= 3 ? 'text-[var(--primary-terracotta)]' : ''}>Photos</span>
          <span className={currentStep >= 4 ? 'text-[var(--primary-terracotta)]' : ''}>Details</span>
          <span className={currentStep >= 5 ? 'text-[var(--primary-terracotta)]' : ''}>Review</span>
        </div>
      </div>

      {/* Form Content */}
      <div className="px-6 py-6 pb-32">
        {currentStep === 1 && (
          <Step1BasicInfo listing={listing} updateListing={updateListing} />
        )}
        {currentStep === 2 && (
          <Step2Location listing={listing} updateListing={updateListing} />
        )}
        {currentStep === 3 && (
          <Step3Photos listing={listing} updateListing={updateListing} />
        )}
        {currentStep === 4 && (
          <Step4Details listing={listing} updateListing={updateListing} />
        )}
        {currentStep === 5 && (
          <Step5Review listing={listing} />
        )}
      </div>

      {/* Navigation Buttons */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[var(--border-light)] px-6 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
        <div className="flex gap-3">
          <Button
            variant="secondary"
            size="large"
            onClick={handleBack}
            className="flex-1"
          >
            <ChevronLeft size={20} />
            {currentStep === 1 ? 'Cancel' : 'Back'}
          </Button>
          {currentStep < totalSteps ? (
            <Button
              variant="primary"
              size="large"
              onClick={handleNext}
              disabled={!canProceed()}
              className="flex-1"
            >
              Next
              <ChevronRight size={20} />
            </Button>
          ) : (
            <Button
              variant="primary"
              size="large"
              onClick={handlePublish}
              disabled={!canProceed()}
              className="flex-1"
            >
              <CheckCircle size={20} />
              Publish Listing
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

// STEP 1: Basic Info
function Step1BasicInfo({ 
  listing, 
  updateListing 
}: { 
  listing: Partial<NewListing>; 
  updateListing: (updates: Partial<NewListing>) => void;
}) {
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-[var(--primary-terracotta)]/10 rounded-full flex items-center justify-center">
            <Home size={24} className="text-[var(--primary-terracotta)]" />
          </div>
          <div>
            <h2 className="text-xl">Basic Information</h2>
            <p className="text-sm text-[var(--text-secondary)]">Let's start with the essentials</p>
          </div>
        </div>
      </div>

      {/* Listing Title */}
      <div className="space-y-2">
        <Label htmlFor="title">Listing Title *</Label>
        <Input
          id="title"
          type="text"
          placeholder="e.g., Spacious 2BR in Williamsburg"
          value={listing.title || ''}
          onChange={(e) => updateListing({ title: e.target.value })}
        />
        <p className="text-xs text-[var(--text-secondary)]">
          Create an eye-catching title that describes your space
        </p>
      </div>

      {/* Monthly Rent */}
      <div className="space-y-2">
        <Label htmlFor="rent">Monthly Rent *</Label>
        <div className="relative">
          <DollarSign size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]" />
          <Input
            id="rent"
            type="number"
            placeholder="2000"
            value={listing.rent || ''}
            onChange={(e) => updateListing({ rent: parseInt(e.target.value) || 0 })}
            className="pl-10"
          />
        </div>
        <p className="text-xs text-[var(--text-secondary)]">
          Enter the monthly rent amount in USD
        </p>
      </div>

      {/* Bedrooms & Bathrooms */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="bedrooms">Bedrooms *</Label>
          <div className="flex items-center gap-2">
            <button
              onClick={() => updateListing({ bedrooms: Math.max(0, (listing.bedrooms || 1) - 1) })}
              className="w-10 h-10 bg-[var(--background-cream)] rounded-lg flex items-center justify-center hover:bg-[var(--primary-terracotta)]/10 transition-colors"
            >
              -
            </button>
            <div className="flex-1 flex items-center justify-center gap-2 h-10 bg-[var(--background-cream)] rounded-lg">
              <Bed size={18} className="text-[var(--text-secondary)]" />
              <span>{listing.bedrooms || 1}</span>
            </div>
            <button
              onClick={() => updateListing({ bedrooms: (listing.bedrooms || 1) + 1 })}
              className="w-10 h-10 bg-[var(--background-cream)] rounded-lg flex items-center justify-center hover:bg-[var(--primary-terracotta)]/10 transition-colors"
            >
              +
            </button>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="bathrooms">Bathrooms *</Label>
          <div className="flex items-center gap-2">
            <button
              onClick={() => updateListing({ bathrooms: Math.max(0.5, (listing.bathrooms || 1) - 0.5) })}
              className="w-10 h-10 bg-[var(--background-cream)] rounded-lg flex items-center justify-center hover:bg-[var(--primary-terracotta)]/10 transition-colors"
            >
              -
            </button>
            <div className="flex-1 flex items-center justify-center gap-2 h-10 bg-[var(--background-cream)] rounded-lg">
              <Bath size={18} className="text-[var(--text-secondary)]" />
              <span>{listing.bathrooms || 1}</span>
            </div>
            <button
              onClick={() => updateListing({ bathrooms: (listing.bathrooms || 1) + 0.5 })}
              className="w-10 h-10 bg-[var(--background-cream)] rounded-lg flex items-center justify-center hover:bg-[var(--primary-terracotta)]/10 transition-colors"
            >
              +
            </button>
          </div>
        </div>
      </div>

      {/* Help Text */}
      <div className="bg-[#FFF9F5] border border-[var(--border-light)] rounded-2xl p-4">
        <p className="text-sm text-[var(--text-secondary)]">
          💡 <strong>Tip:</strong> Be accurate with your listing details to attract the right roommates. 
          You'll add photos, location, and amenities in the next steps.
        </p>
      </div>
    </div>
  );
}

// STEP 2: Location
function Step2Location({ 
  listing, 
  updateListing 
}: { 
  listing: Partial<NewListing>; 
  updateListing: (updates: Partial<NewListing>) => void;
}) {
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-[var(--primary-terracotta)]/10 rounded-full flex items-center justify-center">
            <MapPin size={24} className="text-[var(--primary-terracotta)]" />
          </div>
          <div>
            <h2 className="text-xl">Location</h2>
            <p className="text-sm text-[var(--text-secondary)]">Where is your place located?</p>
          </div>
        </div>
      </div>

      {/* Interactive Map */}
      <div className="space-y-3">
        <Label>Pin Your Location *</Label>
        <SimpleMapPicker
          initialLat={listing.coordinates?.lat || 40.7580}
          initialLng={listing.coordinates?.lng || -73.9855}
          onLocationChange={(lat, lng) => updateListing({ coordinates: { lat, lng } })}
        />
        <p className="text-xs text-[var(--text-secondary)]">
          📍 Click on the map to set your exact location
        </p>
      </div>

      {/* Address */}
      <div className="space-y-2">
        <Label htmlFor="address">Street Address *</Label>
        <Input
          id="address"
          type="text"
          placeholder="e.g., 123 Main St, Apt 4B"
          value={listing.address || ''}
          onChange={(e) => updateListing({ address: e.target.value })}
        />
        <p className="text-xs text-[var(--text-secondary)]">
          Your exact address won't be shown until you match with someone
        </p>
      </div>

      {/* Neighborhood */}
      <div className="space-y-2">
        <Label htmlFor="neighborhood">Neighborhood *</Label>
        <select
          id="neighborhood"
          value={listing.neighborhood || ''}
          onChange={(e) => updateListing({ neighborhood: e.target.value })}
          className="w-full px-4 py-2 border border-[var(--border-light)] rounded-xl bg-white"
        >
          <option value="">Select a neighborhood</option>
          <option value="Upper East Side">Upper East Side</option>
          <option value="Upper West Side">Upper West Side</option>
          <option value="Midtown">Midtown</option>
          <option value="Chelsea">Chelsea</option>
          <option value="Greenwich Village">Greenwich Village</option>
          <option value="East Village">East Village</option>
          <option value="SoHo">SoHo</option>
          <option value="Tribeca">Tribeca</option>
          <option value="Financial District">Financial District</option>
          <option value="Brooklyn Heights">Brooklyn Heights</option>
          <option value="Williamsburg">Williamsburg</option>
          <option value="Park Slope">Park Slope</option>
          <option value="Astoria">Astoria</option>
          <option value="Long Island City">Long Island City</option>
        </select>
      </div>

      {/* Coordinates Display */}
      <div className="bg-[#FFF9F5] border border-[var(--border-light)] rounded-2xl p-4">
        <p className="text-sm text-[var(--text-secondary)]">
          📍 <strong>Current Location:</strong><br />
          Lat: {listing.coordinates?.lat.toFixed(4)}, Lng: {listing.coordinates?.lng.toFixed(4)}
        </p>
      </div>
    </div>
  );
}

// STEP 3: Photos
function Step3Photos({ 
  listing, 
  updateListing 
}: { 
  listing: Partial<NewListing>; 
  updateListing: (updates: Partial<NewListing>) => void;
}) {
  const [selectedPhotos, setSelectedPhotos] = useState<string[]>(listing.photos || []);

  // Unsplash sample photos for demo purposes
  const samplePhotos = [
    'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
    'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
    'https://images.unsplash.com/photo-1556912167-f556f1f39faa?w=800',
    'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
    'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=800',
    'https://images.unsplash.com/photo-1505693314120-0d443867891c?w=800',
    'https://images.unsplash.com/photo-1560185127-6d08e92d2222?w=800',
    'https://images.unsplash.com/photo-1560184897-ae75f418493e?w=800',
    'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800',
    'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800',
    'https://images.unsplash.com/photo-1556912167-f556f1f39faa?w=800',
    'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800',
  ];

  const togglePhoto = (photoUrl: string) => {
    const newPhotos = selectedPhotos.includes(photoUrl)
      ? selectedPhotos.filter(p => p !== photoUrl)
      : [...selectedPhotos, photoUrl];
    
    setSelectedPhotos(newPhotos);
    updateListing({ photos: newPhotos });
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-[var(--primary-terracotta)]/10 rounded-full flex items-center justify-center">
            <ImageIcon size={24} className="text-[var(--primary-terracotta)]" />
          </div>
          <div>
            <h2 className="text-xl">Photos</h2>
            <p className="text-sm text-[var(--text-secondary)]">Add photos of your space</p>
          </div>
        </div>
      </div>

      {/* Selected Count */}
      <div className="flex items-center justify-between p-4 bg-[#FFF9F5] rounded-2xl border border-[var(--border-light)]">
        <div>
          <p className="text-sm">Photos Selected</p>
          <p className="text-xs text-[var(--text-secondary)] mt-1">
            {selectedPhotos.length === 0 && 'Select at least 1 photo'}
            {selectedPhotos.length === 1 && '1 photo selected'}
            {selectedPhotos.length > 1 && `${selectedPhotos.length} photos selected`}
          </p>
        </div>
        <div className="text-2xl text-[var(--primary-terracotta)]">
          {selectedPhotos.length}/12
        </div>
      </div>

      {/* Photo Grid */}
      <div>
        <Label className="mb-3 block">Choose Photos *</Label>
        <div className="grid grid-cols-2 gap-3">
          {samplePhotos.map((photo, index) => {
            const isSelected = selectedPhotos.includes(photo);
            return (
              <button
                key={index}
                onClick={() => togglePhoto(photo)}
                className={`relative aspect-square rounded-2xl overflow-hidden border-2 transition-all ${
                  isSelected 
                    ? 'border-[var(--primary-terracotta)] ring-2 ring-[var(--primary-terracotta)]/20' 
                    : 'border-[var(--border-light)] hover:border-[var(--primary-terracotta)]/50'
                }`}
              >
                <ImageWithFallback
                  src={photo}
                  alt={`Room photo ${index + 1}`}
                  className="w-full h-full object-cover"
                />
                {isSelected && (
                  <div className="absolute top-2 right-2 w-8 h-8 bg-[var(--primary-terracotta)] rounded-full flex items-center justify-center">
                    <CheckCircle size={20} className="text-white" />
                  </div>
                )}
                {isSelected && (
                  <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs">
                    #{selectedPhotos.indexOf(photo) + 1}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Help Text */}
      <div className="bg-[#FFF9F5] border border-[var(--border-light)] rounded-2xl p-4">
        <p className="text-sm text-[var(--text-secondary)]">
          💡 <strong>Tips for great photos:</strong><br />
          • Make sure rooms are well-lit and clean<br />
          • Show multiple angles of each room<br />
          • Include photos of common areas<br />
          • Your first photo will be the main listing image
        </p>
      </div>
    </div>
  );
}

// STEP 4: Details
function Step4Details({ 
  listing, 
  updateListing 
}: { 
  listing: Partial<NewListing>; 
  updateListing: (updates: Partial<NewListing>) => void;
}) {
  const availableAmenities = [
    'WiFi', 'Air Conditioning', 'Heating', 'Washer', 'Dryer',
    'Dishwasher', 'Parking', 'Gym', 'Pool', 'Elevator',
    'Doorman', 'Balcony', 'Rooftop Access', 'Storage', 'Bike Storage'
  ];

  const toggleAmenity = (amenity: string) => {
    const current = listing.amenities || [];
    const updated = current.includes(amenity)
      ? current.filter(a => a !== amenity)
      : [...current, amenity];
    updateListing({ amenities: updated });
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-[var(--primary-terracotta)]/10 rounded-full flex items-center justify-center">
            <CheckCircle size={24} className="text-[var(--primary-terracotta)]" />
          </div>
          <div>
            <h2 className="text-xl">Details & Amenities</h2>
            <p className="text-sm text-[var(--text-secondary)]">Tell us more about your place</p>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="space-y-2">
        <Label htmlFor="description">Description *</Label>
        <Textarea
          id="description"
          placeholder="Describe your space, the neighborhood, nearby transit, what you're looking for in a roommate..."
          value={listing.description || ''}
          onChange={(e) => updateListing({ description: e.target.value })}
          rows={5}
        />
        <p className="text-xs text-[var(--text-secondary)]">
          {listing.description?.length || 0}/500 characters
        </p>
      </div>

      {/* Amenities */}
      <div className="space-y-3">
        <Label>Amenities</Label>
        <div className="grid grid-cols-2 gap-2">
          {availableAmenities.map((amenity) => {
            const isSelected = listing.amenities?.includes(amenity);
            return (
              <button
                key={amenity}
                onClick={() => toggleAmenity(amenity)}
                className={`p-3 rounded-xl border-2 text-sm transition-all ${
                  isSelected
                    ? 'border-[var(--primary-terracotta)] bg-[var(--primary-terracotta)]/10 text-[var(--primary-terracotta)]'
                    : 'border-[var(--border-light)] hover:border-[var(--primary-terracotta)]/30'
                }`}
              >
                {amenity}
              </button>
            );
          })}
        </div>
      </div>

      {/* Utilities */}
      <div className="space-y-2">
        <Label htmlFor="utilities">Utilities</Label>
        <select
          id="utilities"
          value={listing.utilities || 'included'}
          onChange={(e) => updateListing({ utilities: e.target.value })}
          className="w-full px-4 py-2 border border-[var(--border-light)] rounded-xl bg-white"
        >
          <option value="included">Included in rent</option>
          <option value="split">Split with roommates</option>
          <option value="separate">Paid separately</option>
        </select>
      </div>

      {/* Toggles */}
      <div className="space-y-3">
        <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-[var(--border-light)]">
          <div>
            <p className="text-sm">Pets Allowed</p>
            <p className="text-xs text-[var(--text-secondary)] mt-1">Are pets welcome?</p>
          </div>
          <button
            onClick={() => updateListing({ petsAllowed: !listing.petsAllowed })}
            className={`w-12 h-6 rounded-full transition-colors ${
              listing.petsAllowed ? 'bg-[var(--primary-terracotta)]' : 'bg-gray-300'
            }`}
          >
            <div
              className={`w-5 h-5 bg-white rounded-full transition-transform ${
                listing.petsAllowed ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-[var(--border-light)]">
          <div>
            <p className="text-sm">Furnished</p>
            <p className="text-xs text-[var(--text-secondary)] mt-1">Is the space furnished?</p>
          </div>
          <button
            onClick={() => updateListing({ furnished: !listing.furnished })}
            className={`w-12 h-6 rounded-full transition-colors ${
              listing.furnished ? 'bg-[var(--primary-terracotta)]' : 'bg-gray-300'
            }`}
          >
            <div
              className={`w-5 h-5 bg-white rounded-full transition-transform ${
                listing.furnished ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-[var(--border-light)]">
          <div>
            <p className="text-sm">Smoking Allowed</p>
            <p className="text-xs text-[var(--text-secondary)] mt-1">Can tenants smoke indoors?</p>
          </div>
          <button
            onClick={() => updateListing({ smokingAllowed: !listing.smokingAllowed })}
            className={`w-12 h-6 rounded-full transition-colors ${
              listing.smokingAllowed ? 'bg-[var(--primary-terracotta)]' : 'bg-gray-300'
            }`}
          >
            <div
              className={`w-5 h-5 bg-white rounded-full transition-transform ${
                listing.smokingAllowed ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Lease Length */}
      <div className="space-y-2">
        <Label htmlFor="leaseLength">Lease Length</Label>
        <select
          id="leaseLength"
          value={listing.leaseLength || '12 months'}
          onChange={(e) => updateListing({ leaseLength: e.target.value })}
          className="w-full px-4 py-2 border border-[var(--border-light)] rounded-xl bg-white"
        >
          <option value="1 month">1 month</option>
          <option value="3 months">3 months</option>
          <option value="6 months">6 months</option>
          <option value="12 months">12 months (1 year)</option>
          <option value="18 months">18 months</option>
          <option value="24 months">24 months (2 years)</option>
          <option value="flexible">Flexible</option>
        </select>
      </div>

      {/* Available Date */}
      <div className="space-y-2">
        <Label htmlFor="availableDate">Available From *</Label>
        <Input
          id="availableDate"
          type="date"
          value={listing.availableDate || ''}
          onChange={(e) => updateListing({ availableDate: e.target.value })}
        />
        <p className="text-xs text-[var(--text-secondary)]">
          When can the new roommate move in?
        </p>
      </div>
    </div>
  );
}

// STEP 5: Review
function Step5Review({ listing }: { listing: Partial<NewListing> }) {
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
            <CheckCircle size={24} className="text-green-600" />
          </div>
          <div>
            <h2 className="text-xl">Review & Publish</h2>
            <p className="text-sm text-[var(--text-secondary)]">Check everything looks good</p>
          </div>
        </div>
      </div>

      {/* Photo Gallery Preview */}
      {listing.photos && listing.photos.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm">Photos ({listing.photos.length})</h3>
          <div className="grid grid-cols-3 gap-2">
            {listing.photos.slice(0, 6).map((photo, index) => (
              <div key={index} className="aspect-square rounded-xl overflow-hidden">
                <ImageWithFallback
                  src={photo}
                  alt={`Listing photo ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
            {listing.photos.length > 6 && (
              <div className="aspect-square rounded-xl bg-[var(--background-cream)] flex items-center justify-center">
                <p className="text-sm text-[var(--text-secondary)]">+{listing.photos.length - 6} more</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Listing Preview Card */}
      <div className="bg-white rounded-2xl p-6 space-y-4 border border-[var(--border-light)]">
        <div>
          <h3 className="text-xl mb-1">{listing.title}</h3>
          <div className="flex items-center gap-3 text-sm text-[var(--text-secondary)]">
            <span className="flex items-center gap-1">
              <MapPin size={14} />
              {listing.neighborhood}
            </span>
            <span className="flex items-center gap-1">
              <Bed size={14} />
              {listing.bedrooms} bed
            </span>
            <span className="flex items-center gap-1">
              <Bath size={14} />
              {listing.bathrooms} bath
            </span>
          </div>
        </div>

        <div className="py-4 border-t border-[var(--border-light)]">
          <div className="text-2xl text-[var(--primary-terracotta)] mb-1">
            ${listing.rent}/month
          </div>
          <p className="text-xs text-[var(--text-secondary)]">
            Available from {listing.availableDate ? new Date(listing.availableDate).toLocaleDateString() : 'TBD'}
          </p>
        </div>

        {listing.description && (
          <div className="py-4 border-t border-[var(--border-light)]">
            <h4 className="text-sm mb-2">Description</h4>
            <p className="text-sm text-[var(--text-secondary)] line-clamp-3">
              {listing.description}
            </p>
          </div>
        )}

        {listing.amenities && listing.amenities.length > 0 && (
          <div className="py-4 border-t border-[var(--border-light)]">
            <h4 className="text-sm mb-3">Amenities</h4>
            <div className="flex flex-wrap gap-2">
              {listing.amenities.slice(0, 8).map((amenity, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-[var(--background-cream)] rounded-full text-xs"
                >
                  {amenity}
                </span>
              ))}
              {listing.amenities.length > 8 && (
                <span className="px-3 py-1 bg-[var(--background-cream)] rounded-full text-xs">
                  +{listing.amenities.length - 8} more
                </span>
              )}
            </div>
          </div>
        )}

        <div className="py-4 border-t border-[var(--border-light)] space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-[var(--text-secondary)]">Utilities</span>
            <span className="capitalize">{listing.utilities}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[var(--text-secondary)]">Pets</span>
            <span>{listing.petsAllowed ? '✅ Allowed' : '❌ Not allowed'}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[var(--text-secondary)]">Furnished</span>
            <span>{listing.furnished ? '✅ Yes' : '❌ No'}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[var(--text-secondary)]">Smoking</span>
            <span>{listing.smokingAllowed ? '✅ Allowed' : '❌ Not allowed'}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[var(--text-secondary)]">Lease Length</span>
            <span className="capitalize">{listing.leaseLength}</span>
          </div>
        </div>

        <div className="py-4 border-t border-[var(--border-light)]">
          <h4 className="text-sm mb-2">Location</h4>
          <p className="text-sm text-[var(--text-secondary)]">{listing.address}</p>
          <p className="text-xs text-[var(--text-secondary)] mt-1">
            {listing.neighborhood} • {listing.coordinates?.lat.toFixed(4)}, {listing.coordinates?.lng.toFixed(4)}
          </p>
        </div>
      </div>

      {/* Success Message */}
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-6">
        <div className="flex items-start gap-3">
          <CheckCircle size={24} className="text-green-600 flex-shrink-0 mt-1" />
          <div>
            <h4 className="text-sm mb-2 text-green-900">Ready to Publish!</h4>
            <p className="text-sm text-green-800">
              Your listing looks great! Once published, potential roommates will be able to view and message you about this space.
            </p>
          </div>
        </div>
      </div>

      {/* Tips */}
      <div className="bg-[#FFF9F5] border border-[var(--border-light)] rounded-2xl p-4">
        <p className="text-sm text-[var(--text-secondary)]">
          💡 <strong>What happens next?</strong><br />
          • Your listing will appear in search results<br />
          • Users can save and message you about it<br />
          • You'll be notified when someone expresses interest<br />
          • You can edit or unpublish anytime from your profile
        </p>
      </div>
    </div>
  );
}