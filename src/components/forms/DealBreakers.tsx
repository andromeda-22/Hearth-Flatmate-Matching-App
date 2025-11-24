import React from 'react';
import { PreferenceFormData } from '../PreferenceForm';
import { AlertCircle } from 'lucide-react';

interface DealBreakersProps {
  data: Partial<PreferenceFormData>;
  updateData: (updates: Partial<PreferenceFormData>) => void;
}

export function DealBreakers({ data, updateData }: DealBreakersProps) {
  const dealBreakers = data.dealBreakers || {
    noSmoking: false,
    noPets: false,
    cleanlinessLevel: null,
    sleepScheduleMatch: false,
    budgetMatch: false,
    noPartying: false,
    quietEnvironment: false,
  };

  const mustHaves = data.mustHaves || {
    hasHousing: false,
    petsAllowed: false,
    furnished: false,
    separateBathroom: false,
    laundryInUnit: false,
    parking: false,
    nearPublicTransit: false,
  };

  const updateDealBreaker = (key: string, value: boolean | string | null) => {
    updateData({
      dealBreakers: { ...dealBreakers, [key]: value }
    });
  };

  const updateMustHave = (key: string, value: boolean) => {
    updateData({
      mustHaves: { ...mustHaves, [key]: value }
    });
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl mb-2">Deal Breakers & Must-Haves</h2>
        <p className="text-[var(--text-secondary)] mb-6">
          Set non-negotiable requirements to filter out incompatible matches
        </p>
      </div>

      {/* Deal Breakers */}
      <div>
        <div className="flex items-start gap-2 mb-4">
          <AlertCircle size={20} className="text-red-500 mt-1 flex-shrink-0" />
          <div>
            <h3 className="text-lg mb-1">Deal Breakers</h3>
            <p className="text-sm text-[var(--text-secondary)]">
              Automatically filter out matches that don't meet these criteria
            </p>
          </div>
        </div>

        <div className="space-y-4 bg-white rounded-2xl p-5 border-2 border-red-100">
          {/* No Smoking */}
          <label className="flex items-start gap-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={dealBreakers.noSmoking}
              onChange={(e) => updateDealBreaker('noSmoking', e.target.checked)}
              className="mt-1 w-5 h-5 rounded border-2 border-[var(--border-medium)] text-red-500 focus:ring-red-500"
            />
            <div className="flex-1">
              <span className="block group-hover:text-[var(--primary-terracotta)] transition-colors">
                🚭 Must be non-smoking
              </span>
              <span className="text-sm text-[var(--text-secondary)]">
                Will not match with smokers
              </span>
            </div>
          </label>

          {/* No Pets */}
          <label className="flex items-start gap-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={dealBreakers.noPets}
              onChange={(e) => updateDealBreaker('noPets', e.target.checked)}
              className="mt-1 w-5 h-5 rounded border-2 border-[var(--border-medium)] text-red-500 focus:ring-red-500"
            />
            <div className="flex-1">
              <span className="block group-hover:text-[var(--primary-terracotta)] transition-colors">
                🐾 No pets allowed
              </span>
              <span className="text-sm text-[var(--text-secondary)]">
                Will not match with pet owners
              </span>
            </div>
          </label>

          {/* Cleanliness Level */}
          <div>
            <label className="block mb-2">
              <span className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={dealBreakers.cleanlinessLevel !== null}
                  onChange={(e) => updateDealBreaker('cleanlinessLevel', e.target.checked ? 'very clean' : null)}
                  className="w-5 h-5 rounded border-2 border-[var(--border-medium)] text-red-500 focus:ring-red-500"
                />
                <span className="group-hover:text-[var(--primary-terracotta)] transition-colors">
                  🧹 Minimum cleanliness level required
                </span>
              </span>
            </label>
            {dealBreakers.cleanlinessLevel !== null && (
              <div className="ml-7 mt-2 space-y-2">
                {['very clean', 'moderately clean', 'casual'].map(level => (
                  <label key={level} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="cleanlinessLevel"
                      value={level}
                      checked={dealBreakers.cleanlinessLevel === level}
                      onChange={(e) => updateDealBreaker('cleanlinessLevel', e.target.value)}
                      className="w-4 h-4"
                    />
                    <span className="text-sm capitalize">{level}</span>
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Sleep Schedule Match */}
          <label className="flex items-start gap-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={dealBreakers.sleepScheduleMatch}
              onChange={(e) => updateDealBreaker('sleepScheduleMatch', e.target.checked)}
              className="mt-1 w-5 h-5 rounded border-2 border-[var(--border-medium)] text-red-500 focus:ring-red-500"
            />
            <div className="flex-1">
              <span className="block group-hover:text-[var(--primary-terracotta)] transition-colors">
                😴 Sleep schedule must match
              </span>
              <span className="text-sm text-[var(--text-secondary)]">
                Filter out early birds if you're a night owl (or vice versa)
              </span>
            </div>
          </label>

          {/* Budget Match */}
          <label className="flex items-start gap-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={dealBreakers.budgetMatch}
              onChange={(e) => updateDealBreaker('budgetMatch', e.target.checked)}
              className="mt-1 w-5 h-5 rounded border-2 border-[var(--border-medium)] text-red-500 focus:ring-red-500"
            />
            <div className="flex-1">
              <span className="block group-hover:text-[var(--primary-terracotta)] transition-colors">
                💰 Budget must be compatible
              </span>
              <span className="text-sm text-[var(--text-secondary)]">
                Only match with people in your budget range
              </span>
            </div>
          </label>

          {/* No Partying */}
          <label className="flex items-start gap-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={dealBreakers.noPartying}
              onChange={(e) => updateDealBreaker('noPartying', e.target.checked)}
              className="mt-1 w-5 h-5 rounded border-2 border-[var(--border-medium)] text-red-500 focus:ring-red-500"
            />
            <div className="flex-1">
              <span className="block group-hover:text-[var(--primary-terracotta)] transition-colors">
                🎉 No frequent partying
              </span>
              <span className="text-sm text-[var(--text-secondary)]">
                Prefer a quieter living environment
              </span>
            </div>
          </label>

          {/* Quiet Environment */}
          <label className="flex items-start gap-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={dealBreakers.quietEnvironment}
              onChange={(e) => updateDealBreaker('quietEnvironment', e.target.checked)}
              className="mt-1 w-5 h-5 rounded border-2 border-[var(--border-medium)] text-red-500 focus:ring-red-500"
            />
            <div className="flex-1">
              <span className="block group-hover:text-[var(--primary-terracotta)] transition-colors">
                🤫 Quiet environment essential
              </span>
              <span className="text-sm text-[var(--text-secondary)]">
                Need a peaceful, low-noise living space
              </span>
            </div>
          </label>
        </div>
      </div>

      {/* Must-Haves */}
      <div>
        <div className="flex items-start gap-2 mb-4">
          <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center text-white text-xs mt-1">
            ✓
          </div>
          <div>
            <h3 className="text-lg mb-1">Must-Haves</h3>
            <p className="text-sm text-[var(--text-secondary)]">
              Essential requirements for your living situation
            </p>
          </div>
        </div>

        <div className="space-y-4 bg-white rounded-2xl p-5 border-2 border-green-100">
          {/* Has Housing */}
          <label className="flex items-start gap-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={mustHaves.hasHousing}
              onChange={(e) => updateMustHave('hasHousing', e.target.checked)}
              className="mt-1 w-5 h-5 rounded border-2 border-[var(--border-medium)] text-green-600 focus:ring-green-500"
            />
            <div className="flex-1">
              <span className="block group-hover:text-[var(--primary-terracotta)] transition-colors">
                🏠 Must have housing available
              </span>
              <span className="text-sm text-[var(--text-secondary)]">
                Only show matches who already have a place
              </span>
            </div>
          </label>

          {/* Pets Allowed */}
          <label className="flex items-start gap-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={mustHaves.petsAllowed}
              onChange={(e) => updateMustHave('petsAllowed', e.target.checked)}
              className="mt-1 w-5 h-5 rounded border-2 border-[var(--border-medium)] text-green-600 focus:ring-green-500"
            />
            <div className="flex-1">
              <span className="block group-hover:text-[var(--primary-terracotta)] transition-colors">
                🐕 Pets must be allowed
              </span>
              <span className="text-sm text-[var(--text-secondary)]">
                Pet-friendly housing is essential
              </span>
            </div>
          </label>

          {/* Furnished */}
          <label className="flex items-start gap-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={mustHaves.furnished}
              onChange={(e) => updateMustHave('furnished', e.target.checked)}
              className="mt-1 w-5 h-5 rounded border-2 border-[var(--border-medium)] text-green-600 focus:ring-green-500"
            />
            <div className="flex-1">
              <span className="block group-hover:text-[var(--primary-terracotta)] transition-colors">
                🛋️ Must be furnished
              </span>
              <span className="text-sm text-[var(--text-secondary)]">
                Need a move-in ready space
              </span>
            </div>
          </label>

          {/* Separate Bathroom */}
          <label className="flex items-start gap-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={mustHaves.separateBathroom}
              onChange={(e) => updateMustHave('separateBathroom', e.target.checked)}
              className="mt-1 w-5 h-5 rounded border-2 border-[var(--border-medium)] text-green-600 focus:ring-green-500"
            />
            <div className="flex-1">
              <span className="block group-hover:text-[var(--primary-terracotta)] transition-colors">
                🚿 Separate bathroom required
              </span>
              <span className="text-sm text-[var(--text-secondary)]">
                Private bathroom is essential
              </span>
            </div>
          </label>

          {/* Laundry in Unit */}
          <label className="flex items-start gap-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={mustHaves.laundryInUnit}
              onChange={(e) => updateMustHave('laundryInUnit', e.target.checked)}
              className="mt-1 w-5 h-5 rounded border-2 border-[var(--border-medium)] text-green-600 focus:ring-green-500"
            />
            <div className="flex-1">
              <span className="block group-hover:text-[var(--primary-terracotta)] transition-colors">
                👕 In-unit laundry required
              </span>
              <span className="text-sm text-[var(--text-secondary)]">
                Washer/dryer in apartment is a must
              </span>
            </div>
          </label>

          {/* Parking */}
          <label className="flex items-start gap-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={mustHaves.parking}
              onChange={(e) => updateMustHave('parking', e.target.checked)}
              className="mt-1 w-5 h-5 rounded border-2 border-[var(--border-medium)] text-green-600 focus:ring-green-500"
            />
            <div className="flex-1">
              <span className="block group-hover:text-[var(--primary-terracotta)] transition-colors">
                🚗 Parking spot required
              </span>
              <span className="text-sm text-[var(--text-secondary)]">
                Need dedicated parking space
              </span>
            </div>
          </label>

          {/* Near Public Transit */}
          <label className="flex items-start gap-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={mustHaves.nearPublicTransit}
              onChange={(e) => updateMustHave('nearPublicTransit', e.target.checked)}
              className="mt-1 w-5 h-5 rounded border-2 border-[var(--border-medium)] text-green-600 focus:ring-green-500"
            />
            <div className="flex-1">
              <span className="block group-hover:text-[var(--primary-terracotta)] transition-colors">
                🚇 Near public transit
              </span>
              <span className="text-sm text-[var(--text-secondary)]">
                Walking distance to subway/bus
              </span>
            </div>
          </label>
        </div>
      </div>

      {/* Info Box */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <p className="text-sm text-blue-900">
          <strong>💡 Tip:</strong> Deal breakers help filter your matches, but setting too many may limit your options. 
          Only select truly non-negotiable items.
        </p>
      </div>
    </div>
  );
}
