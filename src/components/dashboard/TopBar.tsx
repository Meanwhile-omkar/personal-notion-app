'use client';

import { PlusIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { APP_NAME } from '@/lib/constants';
import { Button } from '@/components/ui/Button';

interface TopBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onNewEntry: () => void;
}

export function TopBar({ searchQuery, onSearchChange, onNewEntry }: TopBarProps) {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
      {/* App Name */}
      <h1 className="font-serif italic text-4xl lg:text-5xl text-text-primary">
        {APP_NAME}
      </h1>

      {/* Search Bar */}
      <div className="relative flex-1 max-w-md w-full">
        <MagnifyingGlassIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search entries..."
          className="glass-input w-full pl-12"
        />
      </div>

      {/* New Entry Button */}
      <Button onClick={onNewEntry} className="whitespace-nowrap">
        <div className="flex items-center gap-2">
          <PlusIcon className="w-5 h-5" />
          <span>New Entry</span>
        </div>
      </Button>
    </div>
  );
}
