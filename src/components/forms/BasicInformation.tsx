import React from 'react';
import { FormStepProps } from '../PreferenceForm';
import { Input } from '../hearth/Input';
import { Card } from '../hearth/Card';
import { User } from 'lucide-react';

export function BasicInformation({ data, updateData }: FormStepProps) {
  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-[var(--primary-terracotta)]/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <User size={32} className="text-[var(--primary-terracotta)]" />
        </div>
        <h2>Let's start with the basics</h2>
        <p className="text-[var(--text-secondary)] mt-2">
          Tell us a bit about yourself
        </p>
      </div>
      
      <Card>
        <div className="space-y-4">
          <Input
            label="Full Name"
            type="text"
            placeholder="Enter your full name"
            value={data.fullName || ''}
            onChange={(e) => updateData({ fullName: e.target.value })}
          />
          
          <Input
            label="Age"
            type="number"
            placeholder="Enter your age"
            value={data.age || ''}
            onChange={(e) => updateData({ age: Number(e.target.value) })}
          />
          
          {/* Pronouns - Segmented Control */}
          <div>
            <label className="block mb-2">Pronouns</label>
            <div className="grid grid-cols-4 gap-2">
              {['She/Her', 'He/Him', 'They/Them', 'Other'].map((pronoun) => (
                <button
                  key={pronoun}
                  type="button"
                  onClick={() => updateData({ pronouns: pronoun })}
                  className={`py-3 px-2 rounded-xl border-2 transition-all text-sm ${
                    data.pronouns === pronoun
                      ? 'border-[var(--primary-terracotta)] bg-[var(--primary-terracotta)]/10 text-[var(--primary-terracotta)]'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {pronoun}
                </button>
              ))}
            </div>
          </div>
          
          {/* Gender - Radio Buttons */}
          <div>
            <label className="block mb-2">Gender</label>
            <div className="space-y-2">
              {['Female', 'Male', 'Non-binary', 'Prefer not to say'].map((gender) => (
                <label key={gender} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer">
                  <input
                    type="radio"
                    name="gender"
                    value={gender}
                    checked={data.gender === gender}
                    onChange={(e) => updateData({ gender: e.target.value })}
                    className="w-5 h-5 text-[var(--primary-terracotta)] focus:ring-[var(--primary-terracotta)]"
                  />
                  <span>{gender}</span>
                </label>
              ))}
            </div>
          </div>
          
          {/* Role - Dropdown */}
          <div>
            <label className="block mb-2">Role</label>
            <select
              value={data.role || ''}
              onChange={(e) => updateData({ role: e.target.value })}
              className="w-full h-[52px] px-4 bg-white border border-[var(--input-border)] rounded-xl
                focus:outline-none focus:border-[var(--primary-terracotta)] focus:ring-2 focus:ring-[var(--primary-terracotta)]/20"
            >
              <option value="">Select your role</option>
              <option value="Undergraduate">Undergraduate</option>
              <option value="Graduate">Graduate</option>
              <option value="Professional">Professional</option>
              <option value="Other">Other</option>
            </select>
          </div>
          
          <Input
            label="University/College"
            type="text"
            placeholder="e.g. Columbia University"
            value={data.university || ''}
            onChange={(e) => updateData({ university: e.target.value })}
          />
          
          <Input
            label="Program/Major"
            type="text"
            placeholder="e.g. Computer Science"
            value={data.program || ''}
            onChange={(e) => updateData({ program: e.target.value })}
          />
          
          <Input
            label="Graduation Year"
            type="number"
            placeholder="e.g. 2025"
            value={data.graduationYear || ''}
            onChange={(e) => updateData({ graduationYear: Number(e.target.value) })}
          />
        </div>
      </Card>
    </div>
  );
}
