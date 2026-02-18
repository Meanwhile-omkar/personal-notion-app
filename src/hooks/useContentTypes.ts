'use client';

import { useEffect, useState } from 'react';
import { doc, onSnapshot, setDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/components/auth/AuthProvider';
import { ContentType } from '@/types/contentType';
import { DEFAULT_CONTENT_TYPES } from '@/lib/constants';

export function useContentTypes() {
  const { user } = useAuth();
  const [types, setTypes] = useState<ContentType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    const settingsRef = doc(db, 'settings', user.uid);

    // Real-time listener
    const unsubscribe = onSnapshot(
      settingsRef,
      async (docSnapshot) => {
        if (docSnapshot.exists()) {
          const data = docSnapshot.data();
          setTypes(data.contentTypes || DEFAULT_CONTENT_TYPES);
        } else {
          // Initialize with defaults if document doesn't exist
          await setDoc(settingsRef, {
            contentTypes: DEFAULT_CONTENT_TYPES,
          });
          setTypes(DEFAULT_CONTENT_TYPES);
        }
        setLoading(false);
      },
      (error) => {
        console.error('Error fetching content types:', error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [user]);

  const updateTypes = async (newTypes: ContentType[]) => {
    if (!user) return;

    const settingsRef = doc(db, 'settings', user.uid);
    await setDoc(settingsRef, {
      contentTypes: newTypes,
    });
  };

  const addType = async (label: string) => {
    const newType: ContentType = {
      id: label.toLowerCase().replace(/\s+/g, '-'),
      label,
      order: types.length,
    };

    const newTypes = [...types, newType];
    await updateTypes(newTypes);
  };

  const deleteType = async (typeId: string) => {
    // Don't allow deleting "All"
    if (typeId === 'all') return;

    const newTypes = types.filter((t) => t.id !== typeId);
    await updateTypes(newTypes);
  };

  const renameType = async (typeId: string, newLabel: string) => {
    const newTypes = types.map((t) =>
      t.id === typeId ? { ...t, label: newLabel } : t
    );
    await updateTypes(newTypes);
  };

  const reorderTypes = async (newTypes: ContentType[]) => {
    // Ensure "All" stays first
    const allType = newTypes.find((t) => t.id === 'all');
    const otherTypes = newTypes.filter((t) => t.id !== 'all');

    const reorderedTypes = [
      allType!,
      ...otherTypes.map((t, index) => ({ ...t, order: index + 1 })),
    ];

    await updateTypes(reorderedTypes);
  };

  return {
    types,
    loading,
    updateTypes,
    addType,
    deleteType,
    renameType,
    reorderTypes,
  };
}
