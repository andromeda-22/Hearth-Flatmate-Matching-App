import React from 'react';
import { FormStepProps } from '../PreferenceForm';
import { Card } from '../hearth/Card';
import { Slider } from '../hearth/Slider';
import { Chip } from '../hearth/Chip';
import { Users } from 'lucide-react';

export function SocialPreferences({ data, updateData }: FormStepProps) {
  const hostingOptions = ['Small dinners', 'Game nights', 'Study sessions', 'Parties', 'Movie nights'];
  
  const toggleHostingOption = (option: string) => {
    const current = data.comfortableHosting || [];
    if (current.includes(option)) {
      updateData({ comfortableHosting: current.filter(o => o !== option) });
    } else {
      updateData({ comfortableHosting: [...current, option] });
    }
  };
  
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-[var(--primary-terracotta)]/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Users size={32} className="text-[var(--primary-terracotta)]" />
        </div>
        <h2>Social & Hosting</h2>
        <p className="text-[var(--text-secondary)] mt-2">
          How social are you at home?
        </p>
      </div>
      
      <Card>
        <div className="space-y-6">
          <div>
            <label className="block mb-4">Social Energy</label>
            <Slider
              min={1}
              max={5}
              value={data.socialEnergy || 3}
              onChange={(value) => updateData({ socialEnergy: value })}
              labels={{
                1: 'Introvert',
                3: 'Balanced',
                5: 'Extrovert'
              }}
            />
          </div>
          
          <div>
            <label className="block mb-3">Hanging out with roommates</label>
            <div className="space-y-2">
              {[
                { value: 'rarely', label: 'Rarely - prefer privacy' },
                { value: 'sometimes', label: 'Sometimes - movie/dinner occasionally' },
                { value: 'often', label: 'Often - enjoy spending time together' },
                { value: 'very-often', label: 'Very often - want to be friends!' }
              ].map((option) => (
                <label 
                  key={option.value}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer"
                >
                  <input
                    type="radio"
                    name="roommateHangout"
                    value={option.value}
                    checked={data.roommateHangout === option.value}
                    onChange={(e) => updateData({ roommateHangout: e.target.value })}
                    className="w-5 h-5 text-[var(--primary-terracotta)] focus:ring-[var(--primary-terracotta)]"
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </div>
          
          <div>
            <label className="block mb-3">Hosting Frequency</label>
            <div className="space-y-2">
              {[
                { value: 'never', label: 'Never/very rarely' },
                { value: '1-2-month', label: '1-2 times a month' },
                { value: 'weekly', label: 'Weekly' },
                { value: 'multiple-week', label: 'Multiple times per week' }
              ].map((option) => (
                <label 
                  key={option.value}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer"
                >
                  <input
                    type="radio"
                    name="hostingFrequency"
                    value={option.value}
                    checked={data.hostingFrequency === option.value}
                    onChange={(e) => updateData({ hostingFrequency: e.target.value })}
                    className="w-5 h-5 text-[var(--primary-terracotta)] focus:ring-[var(--primary-terracotta)]"
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </div>
          
          <div>
            <label className="block mb-3">Comfortable hosting</label>
            <div className="flex flex-wrap gap-2">
              {hostingOptions.map((option) => (
                <Chip
                  key={option}
                  variant={(data.comfortableHosting || []).includes(option) ? 'outline' : 'default'}
                  onClick={() => toggleHostingOption(option)}
                >
                  {option}
                </Chip>
              ))}
            </div>
          </div>
          
          <div>
            <label className="block mb-3">Guests & Overnight Visitors</label>
            <div className="space-y-2">
              {[
                { value: 'no-guests', label: 'Prefer no guests' },
                { value: 'occasional', label: 'Occasional guests are fine' },
                { value: 'frequent', label: 'Frequent guests okay' },
                { value: 'overnight-ok', label: 'Overnight guests okay with communication' }
              ].map((option) => (
                <label 
                  key={option.value}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer"
                >
                  <input
                    type="radio"
                    name="overnightGuests"
                    value={option.value}
                    checked={data.overnightGuests === option.value}
                    onChange={(e) => updateData({ overnightGuests: e.target.value })}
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
