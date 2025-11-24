import React, { useState } from 'react';
import { MapPin, Navigation } from 'lucide-react';

interface SimpleMapPickerProps {
  initialLat: number;
  initialLng: number;
  onLocationChange: (lat: number, lng: number) => void;
}

export function SimpleMapPicker({ initialLat, initialLng, onLocationChange }: SimpleMapPickerProps) {
  const [markerPosition, setMarkerPosition] = useState({ x: 50, y: 50 }); // Center of map in %

  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    setMarkerPosition({ x, y });
    
    // Convert click position to approximate lat/lng for NYC area
    // NYC bounds: roughly 40.4774 to 40.9176 (lat), -74.2591 to -73.7004 (lng)
    const lat = 40.9176 - (y / 100) * (40.9176 - 40.4774);
    const lng = -74.2591 + (x / 100) * (-73.7004 - -74.2591);
    
    onLocationChange(lat, lng);
  };

  const handleUseCurrentLocation = () => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          onLocationChange(latitude, longitude);
          
          // Update marker to approximate position on NYC map
          const x = ((longitude - -74.2591) / (-73.7004 - -74.2591)) * 100;
          const y = ((40.9176 - latitude) / (40.9176 - 40.4774)) * 100;
          setMarkerPosition({ x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) });
        },
        (error) => {
          console.error('Error getting location:', error);
          alert('Unable to get your location. Please click on the map to set your location.');
        }
      );
    } else {
      alert('Geolocation is not supported by your browser.');
    }
  };

  return (
    <div className="space-y-3">
      <div 
        className="relative w-full h-[300px] rounded-2xl overflow-hidden border-2 border-[var(--border-light)] bg-gradient-to-br from-blue-50 to-green-50 cursor-crosshair"
        onClick={handleMapClick}
      >
        {/* Simplified NYC Map Background */}
        <div className="absolute inset-0">
          {/* Grid lines */}
          <div className="absolute inset-0 opacity-20">
            {[...Array(10)].map((_, i) => (
              <React.Fragment key={i}>
                <div 
                  className="absolute h-px bg-gray-400 w-full"
                  style={{ top: `${i * 10}%` }}
                />
                <div 
                  className="absolute w-px bg-gray-400 h-full"
                  style={{ left: `${i * 10}%` }}
                />
              </React.Fragment>
            ))}
          </div>
          
          {/* Neighborhood labels */}
          <div className="absolute top-[20%] left-[30%] text-xs text-gray-500 font-semibold pointer-events-none">
            Manhattan
          </div>
          <div className="absolute top-[40%] left-[60%] text-xs text-gray-500 font-semibold pointer-events-none">
            Brooklyn
          </div>
          <div className="absolute top-[25%] left-[70%] text-xs text-gray-500 font-semibold pointer-events-none">
            Queens
          </div>
          <div className="absolute top-[10%] left-[25%] text-xs text-gray-500 font-semibold pointer-events-none">
            Bronx
          </div>
          
          {/* Water areas */}
          <div className="absolute top-0 left-0 w-[15%] h-full bg-blue-100/50" />
          <div className="absolute bottom-0 right-0 w-[20%] h-[30%] bg-blue-100/50" />
        </div>

        {/* Marker */}
        <div
          className="absolute transform -translate-x-1/2 -translate-y-full transition-all duration-200 ease-out pointer-events-none"
          style={{ 
            left: `${markerPosition.x}%`, 
            top: `${markerPosition.y}%`,
          }}
        >
          <MapPin size={32} className="text-[var(--primary-terracotta)] fill-[var(--primary-terracotta)]/20 drop-shadow-lg" />
        </div>

        {/* Click instruction overlay */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-xs text-[var(--text-secondary)] pointer-events-none">
          📍 Click anywhere to set location
        </div>
      </div>

      {/* Use Current Location Button */}
      <button
        onClick={handleUseCurrentLocation}
        className="w-full py-3 bg-white border-2 border-[var(--border-light)] rounded-xl flex items-center justify-center gap-2 hover:bg-[var(--background-cream)] transition-colors"
      >
        <Navigation size={18} className="text-[var(--primary-terracotta)]" />
        <span className="text-sm">Use My Current Location</span>
      </button>
    </div>
  );
}
