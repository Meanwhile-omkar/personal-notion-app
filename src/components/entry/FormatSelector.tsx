'use client';

import { ContentType } from '@/types/contentType';

interface FormatSelectorProps {
  value: string;
  onChange: (formatTag: string) => void;
  types: ContentType[];
}

export function FormatSelector({ value, onChange, types }: FormatSelectorProps) {
  // Exclude "All" from options
  const selectableTypes = types.filter((t) => t.id !== 'all');

  return (
    <div>
      <label className="block text-sm font-medium text-text-secondary mb-2">
        Content Type
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="glass-input w-full"
      >
        {selectableTypes.map((type) => (
          <option key={type.id} value={type.id}>
            {type.label}
          </option>
        ))}
      </select>
    </div>
  );
}
