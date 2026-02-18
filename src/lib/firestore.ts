import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  collection,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import { db } from './firebase';
import { DEFAULT_CONTENT_TYPES } from './constants';
import { Entry } from '@/types/entry';
import { ContentType } from '@/types/contentType';

// ========== SETTINGS OPERATIONS ==========

export async function initializeUserSettings(userId: string) {
  const settingsRef = doc(db, 'settings', userId);
  const settingsDoc = await getDoc(settingsRef);

  if (!settingsDoc.exists()) {
    await setDoc(settingsRef, {
      contentTypes: DEFAULT_CONTENT_TYPES,
    });
  }
}

export async function getSettings(userId: string) {
  const settingsRef = doc(db, 'settings', userId);
  const settingsDoc = await getDoc(settingsRef);

  if (settingsDoc.exists()) {
    return settingsDoc.data();
  }

  return null;
}

export async function updateContentTypes(userId: string, types: ContentType[]) {
  const settingsRef = doc(db, 'settings', userId);
  await updateDoc(settingsRef, {
    contentTypes: types,
  });
}

// ========== ENTRY OPERATIONS ==========

export async function createEntry(
  userId: string,
  entry: Omit<Entry, 'id' | 'createdAt' | 'updatedAt'>
) {
  const entriesRef = collection(db, 'entries', userId, 'items');
  const newEntryRef = doc(entriesRef);

  const entryData = {
    ...entry,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  await setDoc(newEntryRef, entryData);
  return newEntryRef.id;
}

export async function updateEntry(
  userId: string,
  entryId: string,
  updates: Partial<Omit<Entry, 'id' | 'createdAt' | 'updatedAt'>>
) {
  const entryRef = doc(db, 'entries', userId, 'items', entryId);
  await updateDoc(entryRef, {
    ...updates,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteEntry(userId: string, entryId: string) {
  const entryRef = doc(db, 'entries', userId, 'items', entryId);
  await deleteDoc(entryRef);
}

export async function getEntry(userId: string, entryId: string) {
  const entryRef = doc(db, 'entries', userId, 'items', entryId);
  const entryDoc = await getDoc(entryRef);

  if (entryDoc.exists()) {
    const data = entryDoc.data();
    return {
      id: entryDoc.id,
      ...data,
      createdAt: (data.createdAt as Timestamp).toDate(),
      updatedAt: (data.updatedAt as Timestamp).toDate(),
    } as Entry;
  }

  return null;
}
