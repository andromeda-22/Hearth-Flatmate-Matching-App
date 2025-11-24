import React from 'react';
import { FormStepProps } from '../PreferenceForm';
import { Card } from '../hearth/Card';
import { Chip } from '../hearth/Chip';
import { Heart } from 'lucide-react';

export function HobbiesInterests({ data, updateData }: FormStepProps) {
  const hobbyOptions = [
    'Reading', 'Gaming', 'Sports', 'Gym', 'Yoga', 'Running', 'Cycling',
    'Cooking', 'Baking', 'Photography', 'Art', 'Music', 'Dancing',
    'Hiking', 'Camping', 'Traveling', 'Movies', 'TV shows', 'Podcasts'
  ];
  
  const musicOptions = [
    'Pop', 'Rock', 'Hip-Hop', 'R&B', 'Electronic', 'Jazz', 'Classical',
    'Country', 'Indie', 'Metal', 'K-Pop', 'Latin'
  ];
  
  const activityOptions = [
    'Netflix & chill', 'Board games', 'Video games', 'Cooking together',
    'Going out', 'Cafes', 'Restaurants', 'Bars', 'Clubs', 'Museums',
    'Concerts', 'Sports events', 'Outdoor activities'
  ];
  
  const toggleOption = (category: 'hobbies' | 'music' | 'activities', option: string) => {
    const current = data[category] || [];
    if (current.includes(option)) {
      updateData({ [category]: current.filter((o: string) => o !== option) });
    } else {
      updateData({ [category]: [...current, option] });
    }
  };
  
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-[var(--primary-terracotta)]/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Heart size={32} className="text-[var(--primary-terracotta)]" />
        </div>
        <h2>Hobbies & Interests</h2>
        <p className="text-[var(--text-secondary)] mt-2">
          What do you enjoy? Select all that apply
        </p>
      </div>
      
      <Card>
        <div className="space-y-6">
          <div>
            <label className="block mb-3">Hobbies</label>
            <div className="flex flex-wrap gap-2">
              {hobbyOptions.map((hobby) => (
                <Chip
                  key={hobby}
                  variant={(data.hobbies || []).includes(hobby) ? 'outline' : 'default'}
                  onClick={() => toggleOption('hobbies', hobby)}
                >
                  {hobby}
                </Chip>
              ))}
            </div>
          </div>
          
          <div>
            <label className="block mb-3">Music Preferences</label>
            <div className="flex flex-wrap gap-2">
              {musicOptions.map((genre) => (
                <Chip
                  key={genre}
                  variant={(data.music || []).includes(genre) ? 'outline' : 'default'}
                  onClick={() => toggleOption('music', genre)}
                >
                  {genre}
                </Chip>
              ))}
            </div>
          </div>
          
          <div>
            <label className="block mb-3">Activities You Enjoy</label>
            <div className="flex flex-wrap gap-2">
              {activityOptions.map((activity) => (
                <Chip
                  key={activity}
                  variant={(data.activities || []).includes(activity) ? 'outline' : 'default'}
                  onClick={() => toggleOption('activities', activity)}
                >
                  {activity}
                </Chip>
              ))}
            </div>
          </div>
        </div>
      </Card>
      
      <div className="bg-[var(--primary-terracotta)]/10 rounded-2xl p-6 text-center">
        <p className="text-[var(--text-primary)]">
          🎉 Almost done! Review and submit your preferences on the next screen.
        </p>
      </div>
    </div>
  );
}
