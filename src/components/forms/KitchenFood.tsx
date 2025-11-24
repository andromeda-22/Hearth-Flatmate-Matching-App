import React from 'react';
import { FormStepProps } from '../PreferenceForm';
import { Card } from '../hearth/Card';
import { Chip } from '../hearth/Chip';
import { Slider } from '../hearth/Slider';
import { UtensilsCrossed } from 'lucide-react';

export function KitchenFood({ data, updateData }: FormStepProps) {
  const dietaryOptions = ['Vegetarian', 'Vegan', 'Gluten-free', 'Halal', 'Kosher', 'No restrictions'];
  
  const toggleDietaryPreference = (option: string) => {
    const current = data.dietaryPreferences || [];
    if (current.includes(option)) {
      updateData({ dietaryPreferences: current.filter(o => o !== option) });
    } else {
      updateData({ dietaryPreferences: [...current, option] });
    }
  };
  
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-[var(--primary-terracotta)]/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <UtensilsCrossed size={32} className="text-[var(--primary-terracotta)]" />
        </div>
        <h2>Kitchen & Food</h2>
        <p className="text-[var(--text-secondary)] mt-2">
          Your cooking and eating habits
        </p>
      </div>
      
      <Card>
        <div className="space-y-6">
          <div>
            <label className="block mb-3">How often do you cook?</label>
            <div className="space-y-2">
              {[
                { value: 'rarely', label: 'Rarely - mostly eat out or order in' },
                { value: 'sometimes', label: 'Sometimes - a few times a week' },
                { value: 'often', label: 'Often - most meals at home' },
                { value: 'daily', label: 'Daily - love to cook!' }
              ].map((option) => (
                <label 
                  key={option.value}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer"
                >
                  <input
                    type="radio"
                    name="cookingFrequency"
                    value={option.value}
                    checked={data.cookingFrequency === option.value}
                    onChange={(e) => updateData({ cookingFrequency: e.target.value })}
                    className="w-5 h-5 text-[var(--primary-terracotta)] focus:ring-[var(--primary-terracotta)]"
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </div>
          
          <div>
            <label className="block mb-3">Dietary Preferences</label>
            <div className="flex flex-wrap gap-2">
              {dietaryOptions.map((option) => (
                <Chip
                  key={option}
                  variant={(data.dietaryPreferences || []).includes(option) ? 'outline' : 'default'}
                  onClick={() => toggleDietaryPreference(option)}
                >
                  {option}
                </Chip>
              ))}
            </div>
          </div>
          
          <div>
            <label className="block mb-3">Shared Meals</label>
            <div className="space-y-2">
              {[
                { value: 'never', label: 'Never - prefer to eat separately' },
                { value: 'occasionally', label: 'Occasionally - special occasions' },
                { value: 'regularly', label: 'Regularly - a few times a week' },
                { value: 'often', label: 'Often - enjoy cooking together!' }
              ].map((option) => (
                <label 
                  key={option.value}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer"
                >
                  <input
                    type="radio"
                    name="sharedMeals"
                    value={option.value}
                    checked={data.sharedMeals === option.value}
                    onChange={(e) => updateData({ sharedMeals: e.target.value })}
                    className="w-5 h-5 text-[var(--primary-terracotta)] focus:ring-[var(--primary-terracotta)]"
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </div>
          
          <div>
            <label className="block mb-4">Kitchen Cleanliness Expectations</label>
            <Slider
              min={1}
              max={5}
              value={data.kitchenCleanliness || 3}
              onChange={(value) => updateData({ kitchenCleanliness: value })}
              labels={{
                1: 'Relaxed',
                3: 'Moderate',
                5: 'Spotless'
              }}
            />
          </div>
        </div>
      </Card>
    </div>
  );
}
