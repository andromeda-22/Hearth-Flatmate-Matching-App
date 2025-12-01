import React, { useState, useMemo } from 'react';
import { HearthHeader } from './HearthHeader';
import { Card } from './hearth/Card';
import { Button } from './hearth/Button';
import { housingListings, HousingListing } from '../data/housingListings';
import { users } from '../data/users';
import { MapPin, Bed, DollarSign, Calendar, Users as UsersIcon, Filter, Map, List, Heart, Plus } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { InteractiveMap } from './InteractiveMap';

interface HousingListingsPageProps {
  onBack: () => void;
  onViewListing: (listingId: string) => void;
  currentUserId: string;
  favorites: Set<string>;
  onToggleFavorite: (listingId: string) => void;
  onPostListing?: () => void;
}

type ViewMode = 'list' | 'map';

export function HousingListingsPage({ 
  onBack, 
  onViewListing, 
  currentUserId,
  favorites,
  onToggleFavorite,
  onPostListing
}: HousingListingsPageProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [showFilters, setShowFilters] = useState(false);
  
  // Filter states
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000]);
  const [selectedBoroughs, setSelectedBoroughs] = useState<Set<string>>(new Set());
  const [minBedrooms, setMinBedrooms] = useState(1);
  const [maxBedrooms, setMaxBedrooms] = useState(5);
  const [petsAllowed, setPetsAllowed] = useState(false);
  const [furnished, setFurnished] = useState(false);
  const [availableNow, setAvailableNow] = useState(false);

  // Filter listings
  const filteredListings = useMemo(() => {
    return housingListings.filter(listing => {
      if (listing.rent < priceRange[0] || listing.rent > priceRange[1]) return false;
      if (selectedBoroughs.size > 0 && !selectedBoroughs.has(listing.borough)) return false;
      if (listing.bedrooms < minBedrooms || listing.bedrooms > maxBedrooms) return false;
      if (petsAllowed && !listing.petsAllowed) return false;
      if (furnished && !listing.furnished) return false;
      if (availableNow) {
        const availDate = new Date(listing.availableFrom);
        const now = new Date();
        const thirtyDaysFromNow = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
        if (availDate > thirtyDaysFromNow) return false;
      }
      return true;
    });
  }, [priceRange, selectedBoroughs, minBedrooms, maxBedrooms, petsAllowed, furnished, availableNow]);

  const boroughs = ['Manhattan', 'Brooklyn', 'Queens', 'Bronx', 'Staten Island'];

  const toggleBorough = (borough: string) => {
    const newSet = new Set(selectedBoroughs);
    if (newSet.has(borough)) {
      newSet.delete(borough);
    } else {
      newSet.add(borough);
    }
    setSelectedBoroughs(newSet);
  };

  const clearFilters = () => {
    setPriceRange([0, 10000]);
    setSelectedBoroughs(new Set());
    setMinBedrooms(1);
    setMaxBedrooms(5);
    setPetsAllowed(false);
    setFurnished(false);
    setAvailableNow(false);
  };

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (priceRange[0] > 0 || priceRange[1] < 10000) count++;
    if (selectedBoroughs.size > 0) count++;
    if (minBedrooms > 1 || maxBedrooms < 5) count++;
    if (petsAllowed) count++;
    if (furnished) count++;
    if (availableNow) count++;
    return count;
  }, [priceRange, selectedBoroughs, minBedrooms, maxBedrooms, petsAllowed, furnished, availableNow]);

  return (
    <div className="min-h-screen bg-[var(--background-cream)] pb-24">
      <HearthHeader 
        title="Housing" 
        onBack={onBack}
        showBackButton={true}
      />

      {/* View Toggle & Filter Button */}
      <div className="sticky top-[60px] z-30 bg-[var(--background-cream)] border-b border-[var(--border-light)] px-6 py-3 flex items-center justify-between">
        <div className="flex gap-2">
          <button
            onClick={() => setViewMode('list')}
            className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${
              viewMode === 'list' 
                ? 'bg-[var(--primary-terracotta)] text-white' 
                : 'bg-white text-[var(--text-secondary)] border border-[var(--border-light)]'
            }`}
          >
            <List size={18} />
            <span>List</span>
          </button>
          <button
            onClick={() => setViewMode('map')}
            className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${
              viewMode === 'map' 
                ? 'bg-[var(--primary-terracotta)] text-white' 
                : 'bg-white text-[var(--text-secondary)] border border-[var(--border-light)]'
            }`}
          >
            <Map size={18} />
            <span>Map</span>
          </button>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="px-4 py-2 rounded-lg flex items-center gap-2 bg-white border border-[var(--border-light)] text-[var(--text-primary)] relative"
          >
            <Filter size={18} />
            <span>Filter</span>
            {activeFilterCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[var(--primary-terracotta)] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="bg-white border-b border-[var(--border-light)] px-6 py-4 space-y-4">
          {/* Price Range */}
          <div>
            <label className="block text-sm mb-2">Price Range: ${priceRange[0]} - ${priceRange[1]}</label>
            <div className="flex gap-4 items-center">
              <input
                type="range"
                min="0"
                max="10000"
                step="100"
                value={priceRange[0]}
                onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                className="flex-1"
              />
              <input
                type="range"
                min="0"
                max="10000"
                step="100"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                className="flex-1"
              />
            </div>
          </div>

          {/* Boroughs */}
          <div>
            <label className="block text-sm mb-2">Boroughs</label>
            <div className="flex flex-wrap gap-2">
              {boroughs.map(borough => (
                <button
                  key={borough}
                  onClick={() => toggleBorough(borough)}
                  className={`px-3 py-1 rounded-full text-sm transition-colors ${
                    selectedBoroughs.has(borough)
                      ? 'bg-[var(--primary-terracotta)] text-white'
                      : 'bg-[var(--background-cream)] text-[var(--text-secondary)] border border-[var(--border-light)]'
                  }`}
                >
                  {borough}
                </button>
              ))}
            </div>
          </div>

          {/* Bedrooms */}
          <div>
            <label className="block text-sm mb-2">Bedrooms: {minBedrooms} - {maxBedrooms}</label>
            <div className="flex gap-4 items-center">
              <span className="text-sm">Min:</span>
              <input
                type="range"
                min="1"
                max="5"
                value={minBedrooms}
                onChange={(e) => setMinBedrooms(parseInt(e.target.value))}
                className="flex-1"
              />
              <span className="text-sm">Max:</span>
              <input
                type="range"
                min="1"
                max="5"
                value={maxBedrooms}
                onChange={(e) => setMaxBedrooms(parseInt(e.target.value))}
                className="flex-1"
              />
            </div>
          </div>

          {/* Checkboxes */}
          <div className="flex flex-wrap gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={petsAllowed}
                onChange={(e) => setPetsAllowed(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm">Pets Allowed</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={furnished}
                onChange={(e) => setFurnished(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm">Furnished</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={availableNow}
                onChange={(e) => setAvailableNow(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm">Available Now</span>
            </label>
          </div>

          <div className="flex gap-3">
            <Button variant="secondary" size="small" onClick={clearFilters}>
              Clear All
            </Button>
            <Button variant="primary" size="small" onClick={() => setShowFilters(false)}>
              Apply Filters ({filteredListings.length} results)
            </Button>
          </div>
        </div>
      )}

      {/* Results Count */}
      <div className="px-6 py-3 text-[var(--text-secondary)] text-sm">
        {filteredListings.length} listing{filteredListings.length !== 1 ? 's' : ''} found
      </div>

      {/* Content */}
      {viewMode === 'list' ? (
        <div className="px-6 pb-24 space-y-4">
          {filteredListings.map(listing => (
            <HousingCard
              key={listing.id}
              listing={listing}
              onViewDetails={() => onViewListing(listing.id)}
              isFavorite={favorites.has(listing.id)}
              onToggleFavorite={() => onToggleFavorite(listing.id)}
            />
          ))}
          {filteredListings.length === 0 && (
            <div className="text-center py-12 text-[var(--text-secondary)]">
              <MapPin size={48} className="mx-auto mb-4 opacity-30" />
              <p>No listings match your filters</p>
              <Button variant="secondary" size="small" onClick={clearFilters} className="mt-4">
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      ) : (
        <InteractiveMap
          listings={filteredListings}
          onSelectListing={onViewListing}
          favorites={favorites}
          onToggleFavorite={onToggleFavorite}
        />
      )}

      {/* Floating Action Button - Post Listing */}
      {onPostListing && (
        <button
          onClick={onPostListing}
          className="fixed right-6 z-40 w-14 h-14 bg-[var(--primary-terracotta)] text-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
          style={{ bottom: 'calc(7rem + env(safe-area-inset-bottom))' }}
          aria-label="Post a listing"
        >
          <Plus size={28} />
        </button>
      )}
    </div>
  );
}

function HousingCard({ 
  listing, 
  onViewDetails,
  isFavorite,
  onToggleFavorite 
}: { 
  listing: HousingListing; 
  onViewDetails: () => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}) {
  const poster = users.find(u => u.id === listing.postedBy);

  return (
    <Card className="overflow-hidden p-0">
      {/* Image */}
      <div className="relative h-48">
        <ImageWithFallback
          src={listing.photos[0]}
          alt={listing.title}
          className="w-full h-full object-cover"
        />
        {/* Favorite Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite();
          }}
          className="absolute top-3 right-3 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors"
        >
          <Heart 
            size={20} 
            className={isFavorite ? 'fill-[var(--primary-terracotta)] text-[var(--primary-terracotta)]' : 'text-[var(--text-secondary)]'}
          />
        </button>
        {/* Price Badge */}
        <div className="absolute bottom-3 left-3 bg-[var(--primary-terracotta)] text-white px-3 py-1 rounded-full flex items-center gap-1">
          <DollarSign size={16} />
          <span className="font-semibold">{listing.rent}/mo</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        <div>
          <h3 className="mb-1">{listing.title}</h3>
          <p className="text-sm text-[var(--text-secondary)] flex items-center gap-1">
            <MapPin size={14} />
            {listing.neighborhood}, {listing.borough}
          </p>
        </div>

        <div className="flex flex-wrap gap-3 text-sm text-[var(--text-secondary)]">
          <span className="flex items-center gap-1">
            <Bed size={16} />
            {listing.bedrooms} bed / {listing.bathrooms} bath
          </span>
          <span className="flex items-center gap-1">
            <UsersIcon size={16} />
            {listing.availableRooms} room{listing.availableRooms > 1 ? 's' : ''} available
          </span>
          <span className="flex items-center gap-1">
            <Calendar size={16} />
            {new Date(listing.availableFrom).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {listing.petsAllowed && (
            <span className="px-2 py-1 bg-[var(--background-cream)] text-xs rounded">🐾 Pets OK</span>
          )}
          {listing.furnished && (
            <span className="px-2 py-1 bg-[var(--background-cream)] text-xs rounded">🛋️ Furnished</span>
          )}
          {listing.utilities === 'included' && (
            <span className="px-2 py-1 bg-[var(--background-cream)] text-xs rounded">⚡ Utils Inc</span>
          )}
        </div>

        {poster && (
          <div className="flex items-center gap-2 pt-2 border-t border-[var(--border-light)]">
            <ImageWithFallback
              src={poster.photos[0]}
              alt={poster.name}
              className="w-8 h-8 rounded-full object-cover"
            />
            <span className="text-sm text-[var(--text-secondary)]">Posted by {poster.name.split(' ')[0]}</span>
          </div>
        )}

        <Button variant="primary" size="medium" onClick={onViewDetails} className="w-full">
          View Details
        </Button>
      </div>
    </Card>
  );
}