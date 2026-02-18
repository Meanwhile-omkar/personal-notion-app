'use client';

import { Entry } from '@/types/entry';
import { EntryCard } from './EntryCard';

interface EntryGridProps {
  entries: Entry[];
  onEntryClick: (entry: Entry) => void;
}

export function EntryGrid({ entries, onEntryClick }: EntryGridProps) {
  if (entries.length === 0) {
    return (
      <div className="glass-card p-12 text-center">
        <p className="text-text-secondary mb-2">No entries yet</p>
        <p className="text-sm text-text-secondary/70">
          Click "+ New Entry" to capture your first idea
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {entries.map((entry) => (
        <EntryCard key={entry.id} entry={entry} onClick={() => onEntryClick(entry)} />
      ))}
    </div>
  );
}
