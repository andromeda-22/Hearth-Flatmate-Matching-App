import React from 'react';
import { Button } from './hearth/Button';
import { MessageCircle, Search, Inbox } from 'lucide-react';

interface EmptyStateProps {
  type: 'no-messages' | 'no-matches';
  onAction?: () => void;
}

export function EmptyState({ type, onAction }: EmptyStateProps) {
  const config = {
    'no-messages': {
      icon: Inbox,
      title: 'No messages yet',
      description: 'Start browsing matches to connect with potential flatmates',
      actionLabel: 'Browse Matches',
      illustration: '📬'
    },
    'no-matches': {
      icon: Search,
      title: 'No matches found',
      description: 'Try adjusting your filters or preferences to see more results',
      actionLabel: 'Reset Filters',
      illustration: '🔍'
    }
  };
  
  const { icon: Icon, title, description, actionLabel, illustration } = config[type];
  
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
      {/* Illustration */}
      <div className="w-32 h-32 mb-6 bg-[var(--primary-terracotta)]/10 rounded-full flex items-center justify-center">
        <span className="text-6xl">{illustration}</span>
      </div>
      
      {/* Title */}
      <h3 className="mb-3">{title}</h3>
      
      {/* Description */}
      <p className="text-[var(--text-secondary)] mb-8 max-w-sm">
        {description}
      </p>
      
      {/* Action Button */}
      {onAction && (
        <Button variant="primary" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
