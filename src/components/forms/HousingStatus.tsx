import React, { useState } from 'react';
import { FormStepProps } from '../PreferenceForm';
import { Input } from '../hearth/Input';
import { Card } from '../hearth/Card';
import { Chip } from '../hearth/Chip';
import { Home, Search, GitMerge } from 'lucide-react';

export function HousingStatus({ data, updateData }: FormStepProps) {
  const [customNeighborhood, setCustomNeighborhood] = useState('');
  
  const addNeighborhood = () => {
    if (customNeighborhood.trim()) {
      const current = data.preferredNeighborhoods || [];
      updateData({ preferredNeighborhoods: [...current, customNeighborhood.trim()] });
      setCustomNeighborhood('');
    }
  };
  
  const removeNeighborhood = (index: number) => {
    const current = data.preferredNeighborhoods || [];
    updateData({ preferredNeighborhoods: current.filter((_, i) => i !== index) });
  };
  
  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-[var(--primary-terracotta)]/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Home size={32} className="text-[var(--primary-terracotta)]" />
        </div>
        <h2>What's your housing situation?</h2>
      </div>
      
      {/* Housing Status Options */}
      <div className="grid grid-cols-1 gap-4">
        <Card
          padding="medium"
          onClick={() => updateData({ housingStatus: 'has-flat' })}
          className={`cursor-pointer transition-all ${
            data.housingStatus === 'has-flat'
              ? 'border-2 border-[var(--primary-terracotta)] ring-2 ring-[var(--primary-terracotta)]/20'
              : 'border-2 border-transparent'
          }`}
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[var(--has-flat-bg)] rounded-xl flex items-center justify-center">
              <Home size={24} className="text-[var(--has-flat-text)]" />
            </div>
            <div>
              <h4>I have a flat and need roommates</h4>
              <p className="text-caption text-[var(--text-secondary)]">You have housing secured</p>
            </div>
          </div>
        </Card>
        
        <Card
          padding="medium"
          onClick={() => updateData({ housingStatus: 'looking' })}
          className={`cursor-pointer transition-all ${
            data.housingStatus === 'looking'
              ? 'border-2 border-[var(--primary-terracotta)] ring-2 ring-[var(--primary-terracotta)]/20'
              : 'border-2 border-transparent'
          }`}
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[var(--looking-bg)] rounded-xl flex items-center justify-center">
              <Search size={24} className="text-[var(--looking-text)]" />
            </div>
            <div>
              <h4>I'm looking for housing with flatmates</h4>
              <p className="text-caption text-[var(--text-secondary)]">You need to find a place</p>
            </div>
          </div>
        </Card>
        
        <Card
          padding="medium"
          onClick={() => updateData({ housingStatus: 'flexible' })}
          className={`cursor-pointer transition-all ${
            data.housingStatus === 'flexible'
              ? 'border-2 border-[var(--primary-terracotta)] ring-2 ring-[var(--primary-terracotta)]/20'
              : 'border-2 border-transparent'
          }`}
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[var(--flexible-bg)] rounded-xl flex items-center justify-center">
              <GitMerge size={24} className="text-[var(--flexible-text)]" />
            </div>
            <div>
              <h4>I'm flexible - open to either</h4>
              <p className="text-caption text-[var(--text-secondary)]">Either option works for you</p>
            </div>
          </div>
        </Card>
      </div>
      
      {/* Conditional Fields Based on Housing Status */}
      {data.housingStatus === 'has-flat' && (
        <Card>
          <div className="space-y-4">
            <h3>Tell us about your flat</h3>
            
            <Input
              label="City/Area"
              type="text"
              placeholder="e.g. New York"
              value={data.city || ''}
              onChange={(e) => updateData({ city: e.target.value })}
            />
            
            <Input
              label="Address/Neighborhood"
              type="text"
              placeholder="e.g. Upper West Side"
              value={data.neighborhood || ''}
              onChange={(e) => updateData({ neighborhood: e.target.value })}
            />
            
            <Input
              label="Rent per person"
              type="number"
              placeholder="e.g. 1200"
              value={data.rentPerPerson || ''}
              onChange={(e) => updateData({ rentPerPerson: Number(e.target.value) })}
            />
            
            <Input
              label="Available rooms"
              type="number"
              placeholder="e.g. 2"
              value={data.availableRooms || ''}
              onChange={(e) => updateData({ availableRooms: Number(e.target.value) })}
            />
            
            <Input
              label="Move-in date"
              type="date"
              value={data.moveInDate || ''}
              onChange={(e) => updateData({ moveInDate: e.target.value })}
            />
          </div>
        </Card>
      )}
      
      {(data.housingStatus === 'looking' || data.housingStatus === 'flexible') && (
        <Card>
          <div className="space-y-4">
            <h3>What are you looking for?</h3>
            
            <Input
              label="City/Area"
              type="text"
              placeholder="e.g. New York"
              value={data.city || ''}
              onChange={(e) => updateData({ city: e.target.value })}
            />
            
            {/* Preferred Neighborhoods */}
            <div>
              <label className="block mb-2">Preferred Neighborhoods</label>
              <div className="flex gap-2 mb-2">
                <Input
                  type="text"
                  placeholder="Add neighborhood"
                  value={customNeighborhood}
                  onChange={(e) => setCustomNeighborhood(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addNeighborhood();
                    }
                  }}
                />
                <button
                  type="button"
                  onClick={addNeighborhood}
                  className="px-4 bg-[var(--primary-terracotta)] text-white rounded-xl hover:bg-[var(--secondary-clay)]"
                >
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {(data.preferredNeighborhoods || []).map((neighborhood, index) => (
                  <Chip key={index} onRemove={() => removeNeighborhood(index)}>
                    {neighborhood}
                  </Chip>
                ))}
              </div>
            </div>
            
            {/* Budget Range */}
            <div>
              <label className="block mb-2">Budget Range (monthly)</label>
              <div className="grid grid-cols-2 gap-4">
                <Input
                  type="number"
                  placeholder="Min"
                  value={data.budgetMin || ''}
                  onChange={(e) => updateData({ budgetMin: Number(e.target.value) })}
                />
                <Input
                  type="number"
                  placeholder="Max"
                  value={data.budgetMax || ''}
                  onChange={(e) => updateData({ budgetMax: Number(e.target.value) })}
                />
              </div>
            </div>
            
            <div>
              <label className="block mb-2">Ideal Move-In Window</label>
              <select
                value={data.moveInWindow || ''}
                onChange={(e) => updateData({ moveInWindow: e.target.value })}
                className="w-full h-[52px] px-4 bg-white border border-[var(--input-border)] rounded-xl
                  focus:outline-none focus:border-[var(--primary-terracotta)] focus:ring-2 focus:ring-[var(--primary-terracotta)]/20"
              >
                <option value="">Select timeframe</option>
                <option value="Next 2 weeks">Next 2 weeks</option>
                <option value="1 month">1 month</option>
                <option value="1-3 months">1-3 months</option>
                <option value="3+ months">3+ months</option>
              </select>
            </div>
            
            <div>
              <label className="block mb-2">Lease Length</label>
              <select
                value={data.leaseLength || ''}
                onChange={(e) => updateData({ leaseLength: e.target.value })}
                className="w-full h-[52px] px-4 bg-white border border-[var(--input-border)] rounded-xl
                  focus:outline-none focus:border-[var(--primary-terracotta)] focus:ring-2 focus:ring-[var(--primary-terracotta)]/20"
              >
                <option value="">Select lease length</option>
                <option value="Less than 6 months">{"<"}6 months</option>
                <option value="6-12 months">6-12 months</option>
                <option value="12+ months">12+ months</option>
              </select>
            </div>
            
            <div>
              <label className="block mb-2">Preferred # of Roommates</label>
              <div className="grid grid-cols-4 gap-2">
                {['1', '2-3', '4+', 'Flexible'].map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => updateData({ preferredRoommates: option })}
                    className={`py-3 rounded-xl border-2 transition-all ${
                      data.preferredRoommates === option
                        ? 'border-[var(--primary-terracotta)] bg-[var(--primary-terracotta)]/10 text-[var(--primary-terracotta)]'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}