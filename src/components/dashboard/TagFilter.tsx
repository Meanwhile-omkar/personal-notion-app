'use client';

import { TagChip } from '@/components/ui/TagChip';

interface TagFilterProps {
  allTags: string[];
  selectedTags: string[];
  onTagToggle: (tag: string) => void;
}

export function TagFilter({ allTags, selectedTags, onTagToggle }: TagFilterProps) {
  if (allTags.length === 0) return null;

  return (
    <div className="mb-6">
      <div className="flex items-center gap-2 overflow-x-auto scrollbar-thin pb-2">
        <span className="text-xs text-text-secondary uppercase tracking-wider font-medium whitespace-nowrap">
          Filter by tag:
        </span>
        {allTags.map((tag) => (
          <TagChip
            key={tag}
            label={tag}
            active={selectedTags.includes(tag)}
            onClick={() => onTagToggle(tag)}
          />
        ))}
      </div>
    </div>
  );
}
