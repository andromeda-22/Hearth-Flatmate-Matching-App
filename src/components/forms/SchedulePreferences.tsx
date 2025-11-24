import React from 'react';
import { FormStepProps } from '../PreferenceForm';
import { Card } from '../hearth/Card';
import { Clock } from 'lucide-react';

export function SchedulePreferences({ data, updateData }: FormStepProps) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-[var(--primary-terracotta)]/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Clock size={32} className="text-[var(--primary-terracotta)]" />
        </div>
        <h2>Your Schedule</h2>
        <p className="text-[var(--text-secondary)] mt-2">
          When are you most active?
        </p>
      </div>
      
      <Card>
        <div className="space-y-6">
          <div>
            <label className="block mb-3">Sleep Schedule</label>
            <div className="space-y-2">
              {[
                { value: 'early-bird', label: '🌅 Early bird (sleep before 11pm, wake before 7am)' },
                { value: 'moderate', label: '⏰ Moderate (sleep 11pm-12am, wake 7-9am)' },
                { value: 'night-owl', label: '🦉 Night owl (sleep after 12am, wake after 9am)' }
              ].map((option) => (
                <label 
                  key={option.value}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer"
                >
                  <input
                    type="radio"
                    name="sleepSchedule"
                    value={option.value}
                    checked={data.sleepSchedule === option.value}
                    onChange={(e) => updateData({ sleepSchedule: e.target.value })}
                    className="w-5 h-5 text-[var(--primary-terracotta)] focus:ring-[var(--primary-terracotta)]"
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </div>
          
          <div>
            <label className="block mb-3">Work/Study Schedule</label>
            <div className="space-y-2">
              {[
                { value: '9-5', label: 'Traditional 9-5' },
                { value: 'flexible', label: 'Flexible hours' },
                { value: 'irregular', label: 'Irregular/shift work' },
                { value: 'student', label: 'Student schedule (varies)' }
              ].map((option) => (
                <label 
                  key={option.value}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer"
                >
                  <input
                    type="radio"
                    name="workSchedule"
                    value={option.value}
                    checked={data.workSchedule === option.value}
                    onChange={(e) => updateData({ workSchedule: e.target.value })}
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
