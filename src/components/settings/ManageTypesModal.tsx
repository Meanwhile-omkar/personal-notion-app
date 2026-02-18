'use client';

import { useState, useEffect } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useContentTypes } from '@/hooks/useContentTypes';
import { ContentType } from '@/types/contentType';
import { TrashIcon, PencilIcon, CheckIcon, XMarkIcon, ChevronUpIcon, ChevronDownIcon } from '@heroicons/react/24/outline';

interface ManageTypesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ManageTypesModal({ isOpen, onClose }: ManageTypesModalProps) {
  const { types, addType, deleteType, renameType, reorderTypes } = useContentTypes();
  const [newTypeName, setNewTypeName] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingValue, setEditingValue] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Get editable types (exclude "All")
  const editableTypes = types.filter((t) => t.id !== 'all');

  const handleAddType = async () => {
    if (!newTypeName.trim()) return;

    setIsSubmitting(true);
    try {
      await addType(newTypeName.trim());
      setNewTypeName('');
    } catch (error) {
      console.error('Error adding type:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRenameType = async (typeId: string) => {
    if (!editingValue.trim()) {
      setEditingId(null);
      return;
    }

    setIsSubmitting(true);
    try {
      await renameType(typeId, editingValue.trim());
      setEditingId(null);
    } catch (error) {
      console.error('Error renaming type:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteType = async (typeId: string) => {
    if (!confirm('Entries with this type will become uncategorized. Continue?')) {
      return;
    }

    setIsSubmitting(true);
    try {
      await deleteType(typeId);
    } catch (error) {
      console.error('Error deleting type:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleMoveUp = async (index: number) => {
    if (index === 0) return;

    const newOrder = [...editableTypes];
    [newOrder[index - 1], newOrder[index]] = [newOrder[index], newOrder[index - 1]];

    setIsSubmitting(true);
    try {
      await reorderTypes([types[0], ...newOrder]); // Keep "All" first
    } catch (error) {
      console.error('Error reordering types:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleMoveDown = async (index: number) => {
    if (index === editableTypes.length - 1) return;

    const newOrder = [...editableTypes];
    [newOrder[index], newOrder[index + 1]] = [newOrder[index + 1], newOrder[index]];

    setIsSubmitting(true);
    try {
      await reorderTypes([types[0], ...newOrder]); // Keep "All" first
    } catch (error) {
      console.error('Error reordering types:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Manage Content Types">
      <div className="space-y-6">
        {/* Add New Type */}
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            Add New Type
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={newTypeName}
              onChange={(e) => setNewTypeName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddType()}
              placeholder="Type name..."
              className="glass-input flex-1"
              disabled={isSubmitting}
            />
            <Button onClick={handleAddType} disabled={isSubmitting || !newTypeName.trim()}>
              Add
            </Button>
          </div>
        </div>

        {/* Existing Types List */}
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-3">
            Your Content Types
          </label>
          <div className="space-y-2">
            {editableTypes.map((type, index) => (
              <div
                key={type.id}
                className="glass-card p-4 flex items-center gap-3 group"
              >
                {/* Reorder buttons */}
                <div className="flex flex-col gap-1">
                  <button
                    onClick={() => handleMoveUp(index)}
                    disabled={index === 0 || isSubmitting}
                    className="text-text-secondary hover:text-accent-amber disabled:opacity-30 disabled:cursor-not-allowed transition-smooth"
                    title="Move up"
                  >
                    <ChevronUpIcon className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleMoveDown(index)}
                    disabled={index === editableTypes.length - 1 || isSubmitting}
                    className="text-text-secondary hover:text-accent-amber disabled:opacity-30 disabled:cursor-not-allowed transition-smooth"
                    title="Move down"
                  >
                    <ChevronDownIcon className="w-4 h-4" />
                  </button>
                </div>

                {/* Type name / Edit input */}
                <div className="flex-1">
                  {editingId === type.id ? (
                    <input
                      type="text"
                      value={editingValue}
                      onChange={(e) => setEditingValue(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleRenameType(type.id);
                        if (e.key === 'Escape') setEditingId(null);
                      }}
                      className="glass-input w-full"
                      autoFocus
                      disabled={isSubmitting}
                    />
                  ) : (
                    <span className="text-text-primary font-medium">{type.label}</span>
                  )}
                </div>

                {/* Action buttons */}
                <div className="flex gap-2">
                  {editingId === type.id ? (
                    <>
                      <button
                        onClick={() => handleRenameType(type.id)}
                        disabled={isSubmitting}
                        className="text-accent-amber hover:opacity-80 transition-smooth"
                        title="Save"
                      >
                        <CheckIcon className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => setEditingId(null)}
                        disabled={isSubmitting}
                        className="text-text-secondary hover:text-accent-amber transition-smooth"
                        title="Cancel"
                      >
                        <XMarkIcon className="w-5 h-5" />
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => {
                          setEditingId(type.id);
                          setEditingValue(type.label);
                        }}
                        disabled={isSubmitting}
                        className="text-text-secondary hover:text-accent-amber transition-smooth opacity-0 group-hover:opacity-100"
                        title="Rename"
                      >
                        <PencilIcon className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleDeleteType(type.id)}
                        disabled={isSubmitting}
                        className="text-text-secondary hover:text-red-400 transition-smooth opacity-0 group-hover:opacity-100"
                        title="Delete"
                      >
                        <TrashIcon className="w-5 h-5" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>

          <p className="text-xs text-text-secondary mt-4">
            Tip: Use the arrows to reorder types. "All" cannot be modified or deleted.
          </p>
        </div>

        {/* Close button */}
        <div className="flex justify-end pt-4 border-t border-glass-border">
          <Button onClick={onClose}>Done</Button>
        </div>
      </div>
    </Modal>
  );
}
