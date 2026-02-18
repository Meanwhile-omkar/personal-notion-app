'use client';

import { useEffect, useState, useMemo } from 'react';
import {
  collection,
  onSnapshot,
  doc,
  setDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
  Timestamp,
  query,
  orderBy,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/components/auth/AuthProvider';
import { Entry, EntryStatus } from '@/types/entry';

interface UseEntriesOptions {
  formatFilter?: string;
  tagFilters?: string[];
}

export function useEntries(options: UseEntriesOptions = {}) {
  const { user } = useAuth();
  const [entries, setEntries] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);

  const { formatFilter, tagFilters } = options;

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    const entriesRef = collection(db, 'entries', user.uid, 'items');
    const q = query(entriesRef, orderBy('createdAt', 'desc'));

    // Real-time listener
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const fetchedEntries = snapshot.docs.map((doc) => {
          const data = doc.data();
          return {
            id: doc.id,
            ...data,
            createdAt: (data.createdAt as Timestamp)?.toDate() || new Date(),
            updatedAt: (data.updatedAt as Timestamp)?.toDate() || new Date(),
          } as Entry;
        });

        setEntries(fetchedEntries);
        setLoading(false);
      },
      (error) => {
        console.error('Error fetching entries:', error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [user]);

  // Apply filters client-side
  const filteredEntries = useMemo(() => {
    let result = entries;

    // Format filter (content type)
    if (formatFilter && formatFilter !== 'all') {
      result = result.filter((e) => e.formatTag === formatFilter);
    }

    // Tag filters (OR logic - show if entry has ANY of the selected tags)
    if (tagFilters && tagFilters.length > 0) {
      result = result.filter((e) =>
        tagFilters.some((tag) => e.topicTags.includes(tag))
      );
    }

    return result;
  }, [entries, formatFilter, tagFilters]);

  // CRUD operations
  const createEntry = async (
    entryData: Omit<Entry, 'id' | 'createdAt' | 'updatedAt'>
  ) => {
    if (!user) return;

    const entriesRef = collection(db, 'entries', user.uid, 'items');
    const newEntryRef = doc(entriesRef);

    await setDoc(newEntryRef, {
      ...entryData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    return newEntryRef.id;
  };

  const updateEntry = async (
    entryId: string,
    updates: Partial<Omit<Entry, 'id' | 'createdAt' | 'updatedAt'>>
  ) => {
    if (!user) return;

    const entryRef = doc(db, 'entries', user.uid, 'items', entryId);
    await updateDoc(entryRef, {
      ...updates,
      updatedAt: serverTimestamp(),
    });
  };

  const deleteEntry = async (entryId: string) => {
    if (!user) return;

    const entryRef = doc(db, 'entries', user.uid, 'items', entryId);
    await deleteDoc(entryRef);
  };

  // Get all unique tags from entries
  const allTags = useMemo(() => {
    const tagSet = new Set<string>();
    entries.forEach((entry) => {
      entry.topicTags.forEach((tag) => tagSet.add(tag));
    });
    return Array.from(tagSet).sort();
  }, [entries]);

  // Get counts by status
  const statusCounts = useMemo(() => {
    return {
      raw: entries.filter((e) => e.status === 'raw').length,
      developed: entries.filter((e) => e.status === 'developed').length,
      ready: entries.filter((e) => e.status === 'ready').length,
      posted: entries.filter((e) => e.status === 'posted').length,
    };
  }, [entries]);

  return {
    entries: filteredEntries,
    allEntries: entries,
    loading,
    createEntry,
    updateEntry,
    deleteEntry,
    allTags,
    statusCounts,
  };
}
