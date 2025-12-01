import React, { useState } from 'react';
import { HearthHeader } from './HearthHeader';
import { Button } from './hearth/Button';
import { housingListings } from '../data/housingListings';
import { getUserById } from '../data/users';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { MapPin, Bed, DollarSign, Calendar, Users as UsersIcon, Heart, Share2, Flag, Check, X } from 'lucide-react';

interface HousingDetailPageProps {
  listingId: string;
  onBack: () => void;
  onContact: (userId: string) => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

export function HousingDetailPage({ 
  listingId, 
  onBack, 
  onContact,
  isFavorite,
  onToggleFavorite
}: HousingDetailPageProps) {
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const listing = housingListings.find(l => l.id === listingId);
  const poster = listing ? getUserById(listing.postedBy) : null;

  if (!listing) {
    return (
      <div className="min-h-screen bg-[var(--background-cream)] flex items-center justify-center">
        <div className="text-center">
          <p className="text-[var(--text-secondary)]">Listing not found</p>
          <Button variant="secondary" size="medium" onClick={onBack} className="mt-4">
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(price);
  };

  return (
    <div className="min-h-screen bg-[var(--background-cream)]">
      <HearthHeader 
        title="Listing Details" 
        onBack={onBack}
        rightActions={
          <div className="flex gap-2">
            <button
              onClick={onToggleFavorite}
              className="p-2 hover:bg-white/50 rounded-full transition-colors"
            >
              <Heart 
                size={22} 
                className={isFavorite ? 'fill-[var(--primary-terracotta)] stroke-[var(--primary-terracotta)]' : 'stroke-[var(--text-secondary)]'}
              />
            </button>
            <button className="p-2 hover:bg-white/50 rounded-full transition-colors">
              <Share2 size={22} className="stroke-[var(--text-secondary)]" />
            </button>
          </div>
        }
      />

      {/* Photo Gallery */}
      <div className="relative bg-black">
        <ImageWithFallback
          src={listing.photos[currentPhotoIndex]}
          alt={listing.title}
          className="w-full h-[280px] object-cover"
        />
        
        {/* Photo Navigation Dots */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
          {listing.photos.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentPhotoIndex(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentPhotoIndex 
                  ? 'bg-white w-6' 
                  : 'bg-white/50'
              }`}
            />
          ))}
        </div>

        {/* Photo Counter */}
        <div className="absolute top-4 right-4 bg-black/60 text-white px-3 py-1 rounded-full text-sm">
          {currentPhotoIndex + 1} / {listing.photos.length}
        </div>
      </div>

      {/* Content */}
      <div className="px-6 pb-24">
        {/* Price & Title */}
        <div className="py-6 border-b border-[var(--border-light)]">
          <div className="flex items-start justify-between mb-2">
            <h1 className="text-2xl font-bold text-[var(--text-primary)]">
              {formatPrice(listing.rent)}<span className="text-base font-normal text-[var(--text-secondary)]">/month</span>
            </h1>
          </div>
          <h2 className="text-lg text-[var(--text-primary)] mb-2">{listing.title}</h2>
          <div className="flex items-center gap-1 text-[var(--text-secondary)]">
            <MapPin size={16} />
            <span className="text-sm">{listing.address}, {listing.neighborhood}, {listing.borough}</span>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="py-6 border-b border-[var(--border-light)]">
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-[var(--primary-terracotta)] mb-1">
                <Bed size={20} />
                <span className="font-semibold">{listing.bedrooms}</span>
              </div>
              <p className="text-xs text-[var(--text-secondary)]">Bedrooms</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-[var(--primary-terracotta)] mb-1">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 6L9 8C9 8.55228 8.55228 9 8 9L4 9C3.44772 9 3 8.55228 3 8L3 6"/>
                  <circle cx="6" cy="12" r="1"/>
                  <path d="M14 6L14 18"/>
                  <path d="M21 10L14 10"/>
                  <path d="M21 14L18 14"/>
                  <rect x="3" y="3" width="18" height="18" rx="2"/>
                </svg>
                <span className="font-semibold">{listing.bathrooms}</span>
              </div>
              <p className="text-xs text-[var(--text-secondary)]">Bathrooms</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-[var(--primary-terracotta)] mb-1">
                <UsersIcon size={20} />
                <span className="font-semibold">{listing.availableRooms}</span>
              </div>
              <p className="text-xs text-[var(--text-secondary)]">Available</p>
            </div>
          </div>
        </div>

        {/* Key Details */}
        <div className="py-6 border-b border-[var(--border-light)]">
          <h3 className="font-semibold text-[var(--text-primary)] mb-4">Details</h3>
          <div className="space-y-3">
            <DetailRow icon={<Calendar size={18} />} label="Available From" value={formatDate(listing.availableFrom)} />
            <DetailRow icon={<DollarSign size={18} />} label="Utilities" value={listing.utilities} />
            <DetailRow 
              icon={listing.furnished ? <Check size={18} /> : <X size={18} />} 
              label="Furnished" 
              value={listing.furnished ? 'Yes' : 'No'} 
            />
            <DetailRow 
              icon={listing.petsAllowed ? <Check size={18} /> : <X size={18} />} 
              label="Pets Allowed" 
              value={listing.petsAllowed ? 'Yes' : 'No'} 
            />
            <DetailRow 
              icon={listing.smokingAllowed ? <Check size={18} /> : <X size={18} />} 
              label="Smoking" 
              value={listing.smokingAllowed ? 'Allowed' : 'Not allowed'} 
            />
            <DetailRow icon={<Calendar size={18} />} label="Lease Length" value={listing.leaseLength} />
          </div>
        </div>

        {/* Description */}
        <div className="py-6 border-b border-[var(--border-light)]">
          <h3 className="font-semibold text-[var(--text-primary)] mb-3">Description</h3>
          <p className="text-[var(--text-secondary)] leading-relaxed">{listing.description}</p>
        </div>

        {/* Amenities */}
        <div className="py-6 border-b border-[var(--border-light)]">
          <h3 className="font-semibold text-[var(--text-primary)] mb-4">Amenities</h3>
          <div className="grid grid-cols-2 gap-3">
            {listing.amenities.map((amenity, index) => (
              <div key={index} className="flex items-start gap-2">
                <Check size={16} className="text-[var(--primary-terracotta)] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[var(--text-secondary)]">{amenity}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Posted By */}
        {poster && (
          <div className="py-6">
            <h3 className="font-semibold text-[var(--text-primary)] mb-4">Posted By</h3>
            <div className="flex items-center gap-3">
              <ImageWithFallback
                src={poster.photos[0]}
                alt={poster.name}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div className="flex-1">
                <p className="font-semibold text-[var(--text-primary)]">{poster.name}</p>
                <p className="text-sm text-[var(--text-secondary)]">{poster.occupation === 'student' ? poster.university : 'Working Professional'}</p>
                <p className="text-xs text-[var(--text-secondary)] mt-1">Posted on {formatDate(listing.postedDate)}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Fixed Bottom Actions */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[var(--border-light)] px-6 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
        <div className="max-w-md mx-auto flex gap-3">
          <Button 
            variant="secondary" 
            size="medium" 
            onClick={onBack}
            className="flex-1"
          >
            Back to Listings
          </Button>
          <Button 
            variant="primary" 
            size="medium" 
            onClick={() => onContact(listing.postedBy)}
            className="flex-1"
          >
            Contact
          </Button>
        </div>
      </div>
    </div>
  );
}

function DetailRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="text-[var(--primary-terracotta)]">{icon}</div>
      <div className="flex-1 flex justify-between">
        <span className="text-sm text-[var(--text-secondary)]">{label}</span>
        <span className="text-sm text-[var(--text-primary)] font-medium capitalize">{value}</span>
      </div>
    </div>
  );
}