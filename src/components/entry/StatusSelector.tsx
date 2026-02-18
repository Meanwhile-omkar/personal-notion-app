'use client';

import { EntryStatus } from '@/types/entry';
import { StatusPill } from '@/components/ui/StatusPill';

interface StatusSelectorProps {
  value: EntryStatus;
  onChange: (status: EntryStatus) => void;
}

const statuses: EntryStatus[] = ['raw', 'developed', 'ready', 'posted'];

export function StatusSelector({ value, onChange }: StatusSelectorProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-text-secondary mb-2">
        Status
      </label>
      <div className="flex flex-wrap gap-2">
        {statuses.map((status) => (
          <StatusPill
            key={status}
            status={status}
            active={value === status}
            onClick={() => onChange(status)}
          />
        ))}
      </div>
    </div>
  );
}
