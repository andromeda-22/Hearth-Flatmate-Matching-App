import React from 'react';
import { FormStepProps } from '../PreferenceForm';
import { Card } from '../hearth/Card';
import { Slider } from '../hearth/Slider';
import { Sparkles } from 'lucide-react';

export function CleanlinessHabits({ data, updateData }: FormStepProps) {
  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-[var(--primary-terracotta)]/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Sparkles size={32} className="text-[var(--primary-terracotta)]" />
        </div>
        <h2>Tell us about your home habits</h2>
        <p className="text-[var(--text-secondary)] mt-2">
          Help us find compatible flatmates
        </p>
      </div>
      
      <Card>
        <div className="space-y-8">
          {/* Overall Tidiness Level */}
          <div>
            <label className="block mb-4">Overall Tidiness Level</label>
            <Slider
              min={1}
              max={5}
              value={data.tidiness || 3}
              onChange={(value) => updateData({ tidiness: value })}
              labels={{
                1: 'Very relaxed',
                3: 'Balanced',
                5: 'Very neat'
              }}
            />
          </div>
          
          {/* Clean Common Areas Frequency */}
          <div>
            <label className="block mb-3">How often should common areas be cleaned?</label>
            <div className="space-y-2">
              {[
                { value: 'only-when-dirty', label: 'Only when very dirty' },
                { value: '1-2-weeks', label: 'Every 1-2 weeks' },
                { value: 'weekly', label: 'Weekly' },
                { value: 'multiple-week', label: 'Multiple times per week' }
              ].map((option) => (
                <label 
                  key={option.value}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer"
                >
                  <input
                    type="radio"
                    name="cleanFrequency"
                    value={option.value}
                    checked={data.cleanFrequency === option.value}
                    onChange={(e) => updateData({ cleanFrequency: e.target.value })}
                    className="w-5 h-5 text-[var(--primary-terracotta)] focus:ring-[var(--primary-terracotta)]"
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </div>
          
          {/* Dishes Policy */}
          <div>
            <label className="block mb-3">Dishes should be cleaned...</label>
            <div className="space-y-2">
              {[
                { value: 'overnight', label: 'Can stay overnight', icon: '🌙' },
                { value: 'end-of-day', label: 'By end of day', icon: '⏰' },
                { value: 'right-after', label: 'Right after eating', icon: '✨' }
              ].map((option) => (
                <label 
                  key={option.value}
                  className="flex items-center gap-3 p-4 rounded-xl hover:bg-gray-50 cursor-pointer border-2 transition-all"
                  style={{
                    borderColor: data.dishesPolicy === option.value ? 'var(--primary-terracotta)' : 'transparent',
                    backgroundColor: data.dishesPolicy === option.value ? 'var(--primary-terracotta)10' : ''
                  }}
                >
                  <input
                    type="radio"
                    name="dishesPolicy"
                    value={option.value}
                    checked={data.dishesPolicy === option.value}
                    onChange={(e) => updateData({ dishesPolicy: e.target.value })}
                    className="w-5 h-5 text-[var(--primary-terracotta)] focus:ring-[var(--primary-terracotta)]"
                  />
                  <span className="text-2xl">{option.icon}</span>
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </div>
          
          {/* Cleaning Schedule Importance */}
          <div>
            <label className="block mb-4">How important is a cleaning schedule?</label>
            <Slider
              min={1}
              max={5}
              value={data.cleaningImportance || 3}
              onChange={(value) => updateData({ cleaningImportance: value })}
              labels={{
                1: 'Not important',
                3: 'Somewhat',
                5: 'Very important'
              }}
            />
          </div>
        </div>
      </Card>
    </div>
  );
}
