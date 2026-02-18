'use client';

import { formatDistanceToNow } from 'date-fns';
import { Entry } from '@/types/entry';
import { GlassCard } from '@/components/ui/GlassCard';
import { TagChip } from '@/components/ui/TagChip';
import { StatusDot } from '@/components/ui/StatusPill';

interface EntryCardProps {
  entry: Entry;
  onClick: () => void;
}

export function EntryCard({ entry, onClick }: EntryCardProps) {
  const getPreview = () => {
    if (entry.title) return entry.content;
    return entry.content;
  };

  const getTitle = () => {
    if (entry.title) return entry.title;
    // Use first line as title if no title set
    const firstLine = entry.content.split('\n')[0];
    return firstLine || 'Untitled';
  };

  return (
    <GlassCard onClick={onClick} className="p-6 flex flex-col gap-4">
      {/* Title */}
      <h3 className="font-serif text-lg text-text-primary line-clamp-1">
        {getTitle()}
      </h3>

      {/* Content Preview */}
      <p className="text-sm text-text-secondary line-clamp-2 leading-relaxed">
        {getPreview()}
      </p>

      {/* Tags */}
      {entry.topicTags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {entry.topicTags.map((tag) => (
            <TagChip key={tag} label={tag} />
          ))}
        </div>
      )}

      {/* Footer: Status and Time */}
      <div className="flex items-center justify-between pt-2 border-t border-glass-border">
        <div className="flex items-center gap-2">
          <StatusDot status={entry.status} />
          <span className="text-xs text-text-secondary capitalize">{entry.status}</span>
        </div>
        <span className="text-xs text-text-secondary">
          {formatDistanceToNow(entry.createdAt, { addSuffix: true })}
        </span>
      </div>
    </GlassCard>
  );
}
