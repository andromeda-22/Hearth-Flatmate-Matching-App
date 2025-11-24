import React, { useEffect, useRef, useState } from 'react';
import { HousingListing } from '../data/housingListings';
import { Heart, MapPin, DollarSign, Bed } from 'lucide-react';
import { Button } from './hearth/Button';

interface InteractiveMapProps {
  listings: HousingListing[];
  onSelectListing: (id: string) => void;
  favorites: Set<string>;
  onToggleFavorite: (id: string) => void;
}

export function InteractiveMap({ 
  listings, 
  onSelectListing,
  favorites,
  onToggleFavorite 
}: InteractiveMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);
  const markersRef = useRef<any[]>([]);
  const [selectedListing, setSelectedListing] = useState<HousingListing | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  useEffect(() => {
    // Load Leaflet CSS and JS
    if (!document.getElementById('leaflet-css')) {
      const link = document.createElement('link');
      link.id = 'leaflet-css';
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);
    }

    if (!(window as any).L) {
      const script = document.createElement('script');
      script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      script.onload = () => setMapLoaded(true);
      document.body.appendChild(script);
    } else {
      setMapLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!mapLoaded || !mapContainerRef.current || mapRef.current) return;

    const L = (window as any).L;
    
    // Calculate center
    const center = listings.length > 0
      ? {
          lat: listings.reduce((sum, l) => sum + l.coordinates.lat, 0) / listings.length,
          lng: listings.reduce((sum, l) => sum + l.coordinates.lng, 0) / listings.length
        }
      : { lat: 40.7580, lng: -73.9855 }; // NYC center

    // Initialize map
    const map = L.map(mapContainerRef.current).setView([center.lat, center.lng], 12);

    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);

    mapRef.current = map;

    // Fix map size issue
    setTimeout(() => {
      map.invalidateSize();
    }, 100);

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [mapLoaded, listings]);

  useEffect(() => {
    if (!mapLoaded || !mapRef.current) return;

    const L = (window as any).L;

    // Clear existing markers
    markersRef.current.forEach(marker => marker.remove());
    markersRef.current = [];

    // Create custom icon
    const customIcon = L.divIcon({
      className: 'custom-marker',
      html: `<div class="marker-pin"></div>`,
      iconSize: [30, 42],
      iconAnchor: [15, 42],
      popupAnchor: [0, -42]
    });

    // Add markers for each listing
    listings.forEach(listing => {
      const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(price);
      };

      const marker = L.marker(
        [listing.coordinates.lat, listing.coordinates.lng],
        { icon: customIcon }
      ).addTo(mapRef.current);

      const popupContent = `
        <div style="min-width: 200px;">
          <div style="font-weight: 600; margin-bottom: 4px; color: #2C2C2C;">${formatPrice(listing.rent)}/mo</div>
          <div style="font-size: 14px; margin-bottom: 8px; color: #666;">${listing.title}</div>
          <div style="font-size: 12px; color: #888; margin-bottom: 8px;">${listing.neighborhood}, ${listing.borough}</div>
          <div style="display: flex; gap: 12px; font-size: 12px; color: #666; margin-bottom: 12px;">
            <span>🛏️ ${listing.bedrooms} bed</span>
            <span>🚿 ${listing.bathrooms} bath</span>
          </div>
        </div>
      `;

      marker.bindPopup(popupContent);
      
      marker.on('click', () => {
        setSelectedListing(listing);
      });

      markersRef.current.push(marker);
    });

  }, [mapLoaded, listings]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(price);
  };

  return (
    <div className="relative h-[calc(100vh-220px)]">
      <style>{`
        .custom-marker {
          background: transparent;
          border: none;
        }
        .marker-pin {
          width: 30px;
          height: 42px;
          position: relative;
        }
        .marker-pin::before {
          content: '';
          position: absolute;
          width: 30px;
          height: 30px;
          background: #D96F4E;
          border: 3px solid white;
          border-radius: 50% 50% 50% 0;
          transform: rotate(-45deg);
          box-shadow: 0 2px 8px rgba(0,0,0,0.3);
          left: 0;
          top: 0;
        }
        .marker-pin::after {
          content: '';
          position: absolute;
          width: 8px;
          height: 8px;
          background: white;
          border-radius: 50%;
          left: 11px;
          top: 8px;
          transform: rotate(45deg);
        }
        .leaflet-popup-content-wrapper {
          border-radius: 12px;
          padding: 0;
        }
        .leaflet-popup-content {
          margin: 12px;
        }
      `}</style>

      <div ref={mapContainerRef} className="w-full h-full rounded-lg overflow-hidden" />

      {/* Selected Listing Card */}
      {selectedListing && (
        <div className="absolute bottom-4 left-4 right-4 bg-white rounded-xl shadow-xl p-4 max-w-md mx-auto">
          <div className="flex justify-between items-start mb-3">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xl font-bold text-[var(--text-primary)]">
                  {formatPrice(selectedListing.rent)}<span className="text-sm font-normal text-[var(--text-secondary)]">/mo</span>
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleFavorite(selectedListing.id);
                  }}
                  className="ml-auto"
                >
                  <Heart 
                    size={20} 
                    className={favorites.has(selectedListing.id) ? 'fill-[var(--primary-terracotta)] stroke-[var(--primary-terracotta)]' : 'stroke-[var(--text-secondary)]'}
                  />
                </button>
              </div>
              <p className="text-sm text-[var(--text-primary)] font-medium mb-1">{selectedListing.title}</p>
              <div className="flex items-center gap-1 text-[var(--text-secondary)] text-xs mb-2">
                <MapPin size={12} />
                <span>{selectedListing.neighborhood}, {selectedListing.borough}</span>
              </div>
              <div className="flex gap-3 text-xs text-[var(--text-secondary)]">
                <span className="flex items-center gap-1">
                  <Bed size={12} />
                  {selectedListing.bedrooms} bed
                </span>
                <span>•</span>
                <span>{selectedListing.bathrooms} bath</span>
                <span>•</span>
                <span>{selectedListing.availableRooms} available</span>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="secondary" 
              size="small" 
              onClick={() => setSelectedListing(null)}
              className="flex-1"
            >
              Close
            </Button>
            <Button 
              variant="primary" 
              size="small" 
              onClick={() => onSelectListing(selectedListing.id)}
              className="flex-1"
            >
              View Details
            </Button>
          </div>
        </div>
      )}

      {!mapLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-[var(--background-cream)]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--primary-terracotta)] mx-auto mb-4"></div>
            <p className="text-[var(--text-secondary)]">Loading map...</p>
          </div>
        </div>
      )}
    </div>
  );
}
