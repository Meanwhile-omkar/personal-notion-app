export type EntryStatus = 'raw' | 'developed' | 'ready' | 'posted';

export interface Entry {
  id: string;
  title?: string;
  content: string;
  formatTag: string; // References ContentType id
  topicTags: string[];
  status: EntryStatus;
  createdAt: Date;
  updatedAt: Date;
}
