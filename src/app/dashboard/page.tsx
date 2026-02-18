'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/auth/AuthProvider';
import { useContentTypes } from '@/hooks/useContentTypes';
import { useEntries } from '@/hooks/useEntries';
import { useSearch } from '@/hooks/useSearch';
import { TopBar } from '@/components/dashboard/TopBar';
import { TabBar } from '@/components/dashboard/TabBar';
import { TagFilter } from '@/components/dashboard/TagFilter';
import { PipelineSummary } from '@/components/dashboard/PipelineSummary';
import { EntryGrid } from '@/components/dashboard/EntryGrid';
import { EntryModal } from '@/components/entry/EntryModal';
import { ManageTypesModal } from '@/components/settings/ManageTypesModal';
import { InstallPrompt } from '@/components/dashboard/InstallPrompt';
import { Entry } from '@/types/entry';

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  // State
  const [activeTab, setActiveTab] = useState('all');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEntry, setSelectedEntry] = useState<Entry | null>(null);
  const [showEntryModal, setShowEntryModal] = useState(false);
  const [showManageTypesModal, setShowManageTypesModal] = useState(false);

  // Hooks
  const { types, loading: typesLoading } = useContentTypes();
  const { entries, allEntries, allTags, statusCounts, loading: entriesLoading } = useEntries({
    formatFilter: activeTab,
    tagFilters: selectedTags,
  });

  // Apply search
  const searchedEntries = useSearch(entries, searchQuery);

  // Redirect if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  // Loading state
  if (authLoading || typesLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-text-secondary">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  // Handlers
  const handleTagToggle = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleNewEntry = () => {
    setSelectedEntry(null);
    setShowEntryModal(true);
  };

  const handleEntryClick = (entry: Entry) => {
    setSelectedEntry(entry);
    setShowEntryModal(true);
  };

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Top Bar */}
        <TopBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onNewEntry={handleNewEntry}
        />

        {/* Tab Bar */}
        <TabBar
          types={types}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onManageTypes={() => setShowManageTypesModal(true)}
        />

        {/* PWA Install Prompt */}
        <InstallPrompt />

        {/* Tag Filter */}
        <TagFilter
          allTags={allTags}
          selectedTags={selectedTags}
          onTagToggle={handleTagToggle}
        />

        {/* Pipeline Summary */}
        <PipelineSummary counts={statusCounts} />

        {/* Entry Grid */}
        <EntryGrid entries={searchedEntries} onEntryClick={handleEntryClick} />

        {/* Entry Modal */}
        <EntryModal
          isOpen={showEntryModal}
          onClose={() => setShowEntryModal(false)}
          entry={selectedEntry}
        />

        {/* Manage Types Modal */}
        <ManageTypesModal
          isOpen={showManageTypesModal}
          onClose={() => setShowManageTypesModal(false)}
        />
      </div>
    </div>
  );
}
