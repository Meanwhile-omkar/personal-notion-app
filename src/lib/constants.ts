import { ContentType } from '@/types/contentType';

export const APP_NAME = 'Gambit';

export const DEFAULT_CONTENT_TYPES: ContentType[] = [
  { id: 'all', label: 'All', order: 0 },
  { id: 'linkedin', label: 'LinkedIn', order: 1 },
  { id: 'instagram', label: 'Instagram', order: 2 },
  { id: 'story-time', label: 'Story Time', order: 3 },
  { id: 'observation', label: 'Observation', order: 4 },
  { id: 'business', label: 'Business', order: 5 },
];
