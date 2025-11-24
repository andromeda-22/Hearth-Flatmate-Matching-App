import React, { useState } from 'react';
import { Card } from './hearth/Card';
import { Button } from './hearth/Button';
import { Chip } from './hearth/Chip';
import { Slider } from './hearth/Slider';
import { X } from 'lucide-react';

interface FilterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: (filters: FilterOptions) => void;
}

export interface FilterOptions {
  housingStatus: string[];
  budgetMin: number;
  budgetMax: number;
  location: string[];
  ageMin: number;
  ageMax: number;
  cleanlinessMin: number;
  schedulePreference: string;
}

export function FilterDrawer({ isOpen, onClose, onApply }: FilterDrawerProps) {
  const [filters, setFilters] = useState<FilterOptions>({
    housingStatus: [],
    budgetMin: 0,
    budgetMax: 5000,
    location: [],
    ageMin: 18,
    ageMax: 35,
    cleanlinessMin: 1,
    schedulePreference: 'any'
  });
  
  const [customLocation, setCustomLocation] = useState('');
  
  const toggleHousingStatus = (status: string) => {
    if (filters.housingStatus.includes(status)) {
      setFilters({
        ...filters,
        housingStatus: filters.housingStatus.filter(s => s !== status)
      });
    } else {
      setFilters({
        ...filters,
        housingStatus: [...filters.housingStatus, status]
      });
    }
  };
  
  const addLocation = () => {
    if (customLocation.trim() && !filters.location.includes(customLocation.trim())) {
      setFilters({
        ...filters,
        location: [...filters.location, customLocation.trim()]
      });
      setCustomLocation('');
    }
  };
  
  const removeLocation = (location: string) => {
    setFilters({
      ...filters,
      location: filters.location.filter(l => l !== location)
    });
  };
  
  const handleClearAll = () => {
    setFilters({
      housingStatus: [],
      budgetMin: 0,
      budgetMax: 5000,
      location: [],
      ageMin: 18,
      ageMax: 35,
      cleanlinessMin: 1,
      schedulePreference: 'any'
    });
  };
  
  const handleApply = () => {
    onApply(filters);
    onClose();
  };
  
  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className="relative w-full max-w-md bg-white rounded-t-3xl shadow-2xl max-h-[90vh] overflow-hidden flex flex-col animate-slide-up">
        {/* Handle Bar */}
        <div className="flex justify-center py-3">
          <div className="w-12 h-1 bg-gray-300 rounded-full" />
        </div>
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-[var(--border)] flex items-center justify-between">
          <h2>Filter Matches</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center"
          >
            <X size={20} />
          </button>
        </div>
        
        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {/* Housing Status */}
          <div>
            <label className="block mb-3">Housing Status</label>
            <div className="flex flex-wrap gap-2">
              {['Has flat', 'Looking', 'Flexible'].map((status) => (
                <Chip
                  key={status}
                  variant={filters.housingStatus.includes(status) ? 'outline' : 'default'}
                  onClick={() => toggleHousingStatus(status)}
                >
                  {status}
                </Chip>
              ))}
            </div>
          </div>
          
          {/* Budget Range */}
          <div>
            <label className="block mb-3">Budget Range (monthly)</label>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-caption text-[var(--text-secondary)] mb-2">Min</p>
                <input
                  type="number"
                  value={filters.budgetMin}
                  onChange={(e) => setFilters({ ...filters, budgetMin: Number(e.target.value) })}
                  className="w-full h-12 px-4 bg-white border border-[var(--input-border)] rounded-xl
                    focus:outline-none focus:border-[var(--primary-terracotta)] focus:ring-2 focus:ring-[var(--primary-terracotta)]/20"
                  placeholder="$0"
                />
              </div>
              <div>
                <p className="text-caption text-[var(--text-secondary)] mb-2">Max</p>
                <input
                  type="number"
                  value={filters.budgetMax}
                  onChange={(e) => setFilters({ ...filters, budgetMax: Number(e.target.value) })}
                  className="w-full h-12 px-4 bg-white border border-[var(--input-border)] rounded-xl
                    focus:outline-none focus:border-[var(--primary-terracotta)] focus:ring-2 focus:ring-[var(--primary-terracotta)]/20"
                  placeholder="$5000"
                />
              </div>
            </div>
          </div>
          
          {/* Location */}
          <div>
            <label className="block mb-3">Location</label>
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={customLocation}
                onChange={(e) => setCustomLocation(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addLocation();
                  }
                }}
                placeholder="Add neighborhood"
                className="flex-1 h-12 px-4 bg-white border border-[var(--input-border)] rounded-xl
                  focus:outline-none focus:border-[var(--primary-terracotta)] focus:ring-2 focus:ring-[var(--primary-terracotta)]/20"
              />
              <button
                onClick={addLocation}
                className="px-4 bg-[var(--primary-terracotta)] text-white rounded-xl hover:bg-[var(--secondary-clay)]"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {filters.location.map((loc) => (
                <Chip key={loc} onRemove={() => removeLocation(loc)}>
                  {loc}
                </Chip>
              ))}
            </div>
          </div>
          
          {/* Age Range */}
          <div>
            <label className="block mb-3">Age Range</label>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-caption text-[var(--text-secondary)] mb-2">Min</p>
                <input
                  type="number"
                  value={filters.ageMin}
                  onChange={(e) => setFilters({ ...filters, ageMin: Number(e.target.value) })}
                  className="w-full h-12 px-4 bg-white border border-[var(--input-border)] rounded-xl
                    focus:outline-none focus:border-[var(--primary-terracotta)] focus:ring-2 focus:ring-[var(--primary-terracotta)]/20"
                  min="18"
                  max="99"
                />
              </div>
              <div>
                <p className="text-caption text-[var(--text-secondary)] mb-2">Max</p>
                <input
                  type="number"
                  value={filters.ageMax}
                  onChange={(e) => setFilters({ ...filters, ageMax: Number(e.target.value) })}
                  className="w-full h-12 px-4 bg-white border border-[var(--input-border)] rounded-xl
                    focus:outline-none focus:border-[var(--primary-terracotta)] focus:ring-2 focus:ring-[var(--primary-terracotta)]/20"
                  min="18"
                  max="99"
                />
              </div>
            </div>
          </div>
          
          {/* Cleanliness Minimum */}
          <div>
            <label className="block mb-4">Minimum Cleanliness Level</label>
            <Slider
              min={1}
              max={5}
              value={filters.cleanlinessMin}
              onChange={(value) => setFilters({ ...filters, cleanlinessMin: value })}
              labels={{
                1: 'Any',
                3: 'Moderate',
                5: 'Very clean'
              }}
            />
          </div>
          
          {/* Schedule Preference */}
          <div>
            <label className="block mb-3">Schedule Preference</label>
            <div className="space-y-2">
              {[
                { value: 'early-birds', label: 'Only early birds' },
                { value: 'night-owls', label: 'Only night owls' },
                { value: 'any', label: 'Flexible' }
              ].map((option) => (
                <label 
                  key={option.value}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer"
                >
                  <input
                    type="radio"
                    name="schedulePreference"
                    value={option.value}
                    checked={filters.schedulePreference === option.value}
                    onChange={(e) => setFilters({ ...filters, schedulePreference: e.target.value })}
                    className="w-5 h-5 text-[var(--primary-terracotta)] focus:ring-[var(--primary-terracotta)]"
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
        
        {/* Bottom Actions */}
        <div className="px-6 py-4 border-t border-[var(--border)] bg-white flex items-center justify-between gap-4">
          <button
            onClick={handleClearAll}
            className="text-[var(--primary-terracotta)] hover:underline"
          >
            Clear All
          </button>
          <Button onClick={handleApply} className="flex-1">
            Apply Filters
          </Button>
        </div>
      </div>
      
      <style jsx>{`
        @keyframes slide-up {
          from {
            transform: translateY(100%);
          }
          to {
            transform: translateY(0);
          }
        }
        
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
