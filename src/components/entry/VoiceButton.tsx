'use client';

import { MicrophoneIcon } from '@heroicons/react/24/solid';
import { useVoiceInput } from '@/hooks/useVoiceInput';

interface VoiceButtonProps {
  onTranscript: (text: string) => void;
  interimText?: string;
  onInterimChange?: (text: string) => void;
}

export function VoiceButton({ onTranscript, onInterimChange }: VoiceButtonProps) {
  const { isListening, interimText, isSupported, error, startListening, stopListening } =
    useVoiceInput({
      onTranscript,
    });

  // Notify parent of interim text changes
  if (onInterimChange && interimText !== undefined) {
    onInterimChange(interimText);
  }

  if (!isSupported) {
    return (
      <div className="text-center py-4">
        <p className="text-xs text-text-secondary">
          Voice input is not supported in this browser. Please use Chrome or Edge.
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-4">
        <p className="text-xs text-red-400">{error}</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-3 py-4">
      {/* Voice Button */}
      <button
        onClick={isListening ? stopListening : startListening}
        className={`
          relative flex items-center justify-center w-16 h-16 rounded-full
          transition-all duration-200
          ${
            isListening
              ? 'bg-accent-amber text-background pulse-ring'
              : 'bg-glass-bg border-2 border-glass-border text-text-secondary hover:border-accent-amber hover:text-accent-amber'
          }
        `}
        title={isListening ? 'Stop voice input' : 'Start voice input'}
      >
        <MicrophoneIcon className="w-8 h-8" />
      </button>

      {/* Status Text */}
      <div className="text-center">
        {isListening ? (
          <p className="text-xs text-accent-amber font-medium">
            Listening... (tap to stop)
          </p>
        ) : (
          <p className="text-xs text-text-secondary">
            Tap microphone to start voice input
          </p>
        )}
      </div>

      {/* Interim Text Preview */}
      {interimText && (
        <div className="w-full glass-card p-3 mt-2">
          <p className="text-sm text-text-secondary/70 italic">
            {interimText}
          </p>
        </div>
      )}
    </div>
  );
}
