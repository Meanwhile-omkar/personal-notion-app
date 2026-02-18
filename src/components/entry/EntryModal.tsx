'use client';

import { useState, useEffect } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { FormatSelector } from './FormatSelector';
import { TopicTagInput } from './TopicTagInput';
import { StatusSelector } from './StatusSelector';
import { VoiceButton } from './VoiceButton';
import { Entry, EntryStatus } from '@/types/entry';
import { useContentTypes } from '@/hooks/useContentTypes';
import { useEntries } from '@/hooks/useEntries';

interface EntryModalProps {
  isOpen: boolean;
  onClose: () => void;
  entry?: Entry | null;
}

export function EntryModal({ isOpen, onClose, entry }: EntryModalProps) {
  const { types } = useContentTypes();
  const { createEntry, updateEntry, deleteEntry } = useEntries();

  // Form state
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [formatTag, setFormatTag] = useState('');
  const [topicTags, setTopicTags] = useState<string[]>([]);
  const [status, setStatus] = useState<EntryStatus>('raw');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Initialize form with entry data or defaults
  useEffect(() => {
    if (isOpen) {
      if (entry) {
        // Editing existing entry
        setTitle(entry.title || '');
        setContent(entry.content);
        setFormatTag(entry.formatTag);
        setTopicTags(entry.topicTags);
        setStatus(entry.status);
      } else {
        // New entry - set defaults
        const defaultType = types.find((t) => t.id !== 'all');
        setTitle('');
        setContent('');
        setFormatTag(defaultType?.id || '');
        setTopicTags([]);
        setStatus('raw');
      }
      setShowDeleteConfirm(false);
    }
  }, [isOpen, entry, types]);

  const handleSave = async () => {
    if (!content.trim()) return;

    setIsSubmitting(true);
    try {
      if (entry) {
        // Update existing entry
        await updateEntry(entry.id, {
          title: title.trim() || undefined,
          content: content.trim(),
          formatTag,
          topicTags,
          status,
        });
      } else {
        // Create new entry
        await createEntry({
          title: title.trim() || undefined,
          content: content.trim(),
          formatTag,
          topicTags,
          status,
        });
      }
      onClose();
    } catch (error) {
      console.error('Error saving entry:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!entry) return;

    setIsSubmitting(true);
    try {
      await deleteEntry(entry.id);
      onClose();
    } catch (error) {
      console.error('Error deleting entry:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="space-y-6">
        {/* Title Field */}
        <div>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Give it a name"
            className="w-full bg-transparent border-b border-glass-border text-2xl font-serif italic text-text-primary placeholder-text-secondary/50 focus:outline-none focus:border-accent-amber transition-smooth pb-2"
          />
        </div>

        {/* Content Area */}
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            Content
          </label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Capture your idea..."
            rows={8}
            className="glass-input w-full resize-none"
            autoFocus
          />

          {/* Voice Input */}
          <VoiceButton
            onTranscript={(text) => setContent((prev) => prev + text)}
          />
        </div>

        {/* Format Selector */}
        <FormatSelector value={formatTag} onChange={setFormatTag} types={types} />

        {/* Topic Tags */}
        <TopicTagInput tags={topicTags} onChange={setTopicTags} />

        {/* Status Selector */}
        <StatusSelector value={status} onChange={setStatus} />

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-4 border-t border-glass-border">
          <div>
            {entry && !showDeleteConfirm && (
              <Button
                variant="ghost"
                onClick={() => setShowDeleteConfirm(true)}
                className="text-red-400 hover:text-red-300"
              >
                Delete
              </Button>
            )}
            {showDeleteConfirm && (
              <div className="flex items-center gap-2">
                <span className="text-sm text-text-secondary">Are you sure?</span>
                <Button
                  variant="ghost"
                  onClick={handleDelete}
                  disabled={isSubmitting}
                  className="text-red-400 hover:text-red-300"
                >
                  Yes, delete
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => setShowDeleteConfirm(false)}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
              </div>
            )}
          </div>

          <div className="flex gap-3">
            <Button variant="secondary" onClick={onClose} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button onClick={handleSave} disabled={isSubmitting || !content.trim()}>
              {isSubmitting ? 'Saving...' : entry ? 'Update' : 'Save'}
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
