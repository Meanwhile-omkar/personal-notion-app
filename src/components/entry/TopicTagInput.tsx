'use client';

import { useState, KeyboardEvent } from 'react';
import { TagChip } from '@/components/ui/TagChip';

interface TopicTagInputProps {
  tags: string[];
  onChange: (tags: string[]) => void;
}

export function TopicTagInput({ tags, onChange }: TopicTagInputProps) {
  const [inputValue, setInputValue] = useState('');

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addTag();
    }
  };

  const addTag = () => {
    const trimmedValue = inputValue.trim();
    if (trimmedValue && !tags.includes(trimmedValue)) {
      onChange([...tags, trimmedValue]);
      setInputValue('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    onChange(tags.filter((tag) => tag !== tagToRemove));
  };

  return (
    <div>
      <label className="block text-sm font-medium text-text-secondary mb-2">
        Tags
      </label>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={addTag}
        placeholder="Add tags (press Enter or comma)"
        className="glass-input w-full"
      />
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-3">
          {tags.map((tag) => (
            <TagChip key={tag} label={tag} removable onRemove={() => removeTag(tag)} />
          ))}
        </div>
      )}
    </div>
  );
}
