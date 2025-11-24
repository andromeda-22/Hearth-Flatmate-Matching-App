import React from 'react';
import { FormStepProps } from '../PreferenceForm';
import { Card } from '../hearth/Card';
import { Chip } from '../hearth/Chip';
import { PawPrint } from 'lucide-react';

export function PetsSubstances({ data, updateData }: FormStepProps) {
  const petTypeOptions = ['Dog', 'Cat', 'Bird', 'Fish', 'Small animal'];
  
  const togglePetType = (type: string) => {
    const current = data.petTypes || [];
    if (current.includes(type)) {
      updateData({ petTypes: current.filter(t => t !== type) });
    } else {
      updateData({ petTypes: [...current, type] });
    }
  };
  
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-[var(--primary-terracotta)]/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <PawPrint size={32} className="text-[var(--primary-terracotta)]" />
        </div>
        <h2>Pets & Substances</h2>
        <p className="text-[var(--text-secondary)] mt-2">
          Important compatibility factors
        </p>
      </div>
      
      <Card>
        <div className="space-y-6">
          {/* Pets */}
          <div>
            <label className="block mb-3">Do you have pets?</label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => updateData({ hasPets: true })}
                className={`p-4 rounded-xl border-2 transition-all ${
                  data.hasPets === true
                    ? 'border-[var(--primary-terracotta)] bg-[var(--primary-terracotta)]/10 text-[var(--primary-terracotta)]'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                Yes
              </button>
              <button
                type="button"
                onClick={() => updateData({ hasPets: false })}
                className={`p-4 rounded-xl border-2 transition-all ${
                  data.hasPets === false
                    ? 'border-[var(--primary-terracotta)] bg-[var(--primary-terracotta)]/10 text-[var(--primary-terracotta)]'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                No
              </button>
            </div>
          </div>
          
          {data.hasPets && (
            <div>
              <label className="block mb-3">What type of pets?</label>
              <div className="flex flex-wrap gap-2">
                {petTypeOptions.map((type) => (
                  <Chip
                    key={type}
                    variant={(data.petTypes || []).includes(type) ? 'outline' : 'default'}
                    onClick={() => togglePetType(type)}
                  >
                    {type}
                  </Chip>
                ))}
              </div>
            </div>
          )}
          
          <div>
            <label className="block mb-3">Are you okay living with pets?</label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => updateData({ okWithPets: true })}
                className={`p-4 rounded-xl border-2 transition-all ${
                  data.okWithPets === true
                    ? 'border-[var(--primary-terracotta)] bg-[var(--primary-terracotta)]/10 text-[var(--primary-terracotta)]'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                Yes
              </button>
              <button
                type="button"
                onClick={() => updateData({ okWithPets: false })}
                className={`p-4 rounded-xl border-2 transition-all ${
                  data.okWithPets === false
                    ? 'border-[var(--primary-terracotta)] bg-[var(--primary-terracotta)]/10 text-[var(--primary-terracotta)]'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                No
              </button>
            </div>
          </div>
          
          {/* Smoking */}
          <div>
            <label className="block mb-3">Smoking</label>
            <div className="space-y-2">
              {[
                { value: 'non-smoker', label: 'Non-smoker' },
                { value: 'outside-only', label: 'Smoker - outside only' },
                { value: 'social', label: 'Social smoker' }
              ].map((option) => (
                <label 
                  key={option.value}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer"
                >
                  <input
                    type="radio"
                    name="smoking"
                    value={option.value}
                    checked={data.smoking === option.value}
                    onChange={(e) => updateData({ smoking: e.target.value })}
                    className="w-5 h-5 text-[var(--primary-terracotta)] focus:ring-[var(--primary-terracotta)]"
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </div>
          
          <div>
            <label className="block mb-3">Okay with roommates smoking?</label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => updateData({ okWithSmoking: true })}
                className={`p-4 rounded-xl border-2 transition-all ${
                  data.okWithSmoking === true
                    ? 'border-[var(--primary-terracotta)] bg-[var(--primary-terracotta)]/10 text-[var(--primary-terracotta)]'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                Yes (outside)
              </button>
              <button
                type="button"
                onClick={() => updateData({ okWithSmoking: false })}
                className={`p-4 rounded-xl border-2 transition-all ${
                  data.okWithSmoking === false
                    ? 'border-[var(--primary-terracotta)] bg-[var(--primary-terracotta)]/10 text-[var(--primary-terracotta)]'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                No
              </button>
            </div>
          </div>
          
          {/* Drinking */}
          <div>
            <label className="block mb-3">Drinking</label>
            <div className="space-y-2">
              {[
                { value: 'non-drinker', label: 'Non-drinker' },
                { value: 'social', label: 'Social drinker' },
                { value: 'regular', label: 'Regular drinker' }
              ].map((option) => (
                <label 
                  key={option.value}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer"
                >
                  <input
                    type="radio"
                    name="drinking"
                    value={option.value}
                    checked={data.drinking === option.value}
                    onChange={(e) => updateData({ drinking: e.target.value })}
                    className="w-5 h-5 text-[var(--primary-terracotta)] focus:ring-[var(--primary-terracotta)]"
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </div>
          
          {/* Other Substances */}
          <div>
            <label className="block mb-3">Other Substances</label>
            <div className="space-y-2">
              {[
                { value: 'none', label: 'None' },
                { value: 'cannabis-occasional', label: 'Cannabis - occasional' },
                { value: 'cannabis-regular', label: 'Cannabis - regular' }
              ].map((option) => (
                <label 
                  key={option.value}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer"
                >
                  <input
                    type="radio"
                    name="substances"
                    value={option.value}
                    checked={data.substances === option.value}
                    onChange={(e) => updateData({ substances: e.target.value })}
                    className="w-5 h-5 text-[var(--primary-terracotta)] focus:ring-[var(--primary-terracotta)]"
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
