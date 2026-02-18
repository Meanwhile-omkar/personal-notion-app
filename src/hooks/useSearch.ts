'use client';

import { useMemo } from 'react';
import { Entry } from '@/types/entry';

export function useSearch(entries: Entry[], query: string) {
  return useMemo(() => {
    if (!query || query.trim() === '') {
      return entries;
    }

    const lowerQuery = query.toLowerCase().trim();

    return entries.filter((entry) => {
      // Search in title
      if (entry.title?.toLowerCase().includes(lowerQuery)) {
        return true;
      }

      // Search in content
      if (entry.content.toLowerCase().includes(lowerQuery)) {
        return true;
      }

      // Search in tags
      if (entry.topicTags.some((tag) => tag.toLowerCase().includes(lowerQuery))) {
        return true;
      }

      return false;
    });
  }, [entries, query]);
}
