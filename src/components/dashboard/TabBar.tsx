'use client';

import { Cog6ToothIcon } from '@heroicons/react/24/outline';
import { ContentType } from '@/types/contentType';

interface TabBarProps {
  types: ContentType[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
  onManageTypes: () => void;
}

export function TabBar({ types, activeTab, onTabChange, onManageTypes }: TabBarProps) {
  return (
    <div className="flex items-center gap-3 mb-6 overflow-x-auto scrollbar-thin pb-2">
      {types.map((type) => (
        <button
          key={type.id}
          onClick={() => onTabChange(type.id)}
          className={`
            px-4 py-2 rounded-pill text-sm font-medium whitespace-nowrap transition-smooth
            ${
              activeTab === type.id
                ? 'bg-accent-amber text-background'
                : 'text-text-secondary hover:text-accent-amber'
            }
          `}
        >
          {type.label}
        </button>
      ))}

      {/* Manage Types Button */}
      <button
        onClick={onManageTypes}
        className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-text-secondary hover:text-accent-amber transition-smooth whitespace-nowrap ml-2 border-l border-glass-border pl-4"
        title="Manage content types"
      >
        <Cog6ToothIcon className="w-4 h-4" />
        <span className="hidden sm:inline">Manage Types</span>
      </button>
    </div>
  );
}
