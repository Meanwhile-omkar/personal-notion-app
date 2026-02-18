'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

interface UseVoiceInputOptions {
  onTranscript: (text: string) => void;
  lang?: string;
}

export function useVoiceInput({ onTranscript, lang = 'en-IN' }: UseVoiceInputOptions) {
  const [isListening, setIsListening] = useState(false);
  const [interimText, setInterimText] = useState('');
  const [isSupported, setIsSupported] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const recognitionRef = useRef<any>(null);
  const manuallyStoppedRef = useRef(false);
  const isListeningRef = useRef(false);

  // Check browser support
  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (SpeechRecognition) {
      setIsSupported(true);
    } else {
      setError('Speech recognition is not supported in this browser. Please use Chrome or Edge.');
    }
  }, []);

  // Initialize speech recognition
  useEffect(() => {
    if (!isSupported) return;

    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    // Configure recognition
    recognition.continuous = true; // Don't stop automatically
    recognition.interimResults = true; // Show real-time results
    recognition.lang = lang;

    // Handle results
    recognition.onresult = (event: any) => {
      let interim = '';
      let final = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          final += transcript + ' ';
        } else {
          interim += transcript;
        }
      }

      // Update interim text
      setInterimText(interim);

      // Send final transcript to parent
      if (final) {
        onTranscript(final);
        setInterimText(''); // Clear interim after sending final
      }
    };

    // Handle end event - this is the KEY to persistence
    recognition.onend = () => {
      console.log('Speech recognition ended');

      // If the user hasn't manually stopped AND we're supposed to be listening,
      // restart it automatically
      if (!manuallyStoppedRef.current && isListeningRef.current) {
        console.log('Auto-restarting speech recognition...');
        try {
          recognition.start();
        } catch (err) {
          console.error('Error restarting recognition:', err);
        }
      } else {
        setIsListening(false);
        isListeningRef.current = false;
      }
    };

    // Handle errors
    recognition.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);

      // Don't show errors for no-speech or audio-capture - these are recoverable
      if (event.error === 'no-speech' || event.error === 'audio-capture') {
        // Try to restart if not manually stopped
        if (!manuallyStoppedRef.current && isListeningRef.current) {
          console.log('Recoverable error, attempting restart...');
          setTimeout(() => {
            try {
              recognition.start();
            } catch (err) {
              console.error('Error restarting after recoverable error:', err);
            }
          }, 100);
        }
        return;
      }

      // For other errors, show to user
      if (event.error === 'not-allowed') {
        setError('Microphone access denied. Please allow microphone access and try again.');
      } else if (event.error === 'network') {
        setError('Network error. Please check your connection.');
      } else {
        setError(`Speech recognition error: ${event.error}`);
      }

      setIsListening(false);
      isListeningRef.current = false;
      manuallyStoppedRef.current = true;
    };

    recognitionRef.current = recognition;

    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (err) {
          // Ignore errors on cleanup
        }
      }
    };
  }, [isSupported, lang, onTranscript]);

  const startListening = useCallback(() => {
    if (!recognitionRef.current || isListening) return;

    setError(null);
    manuallyStoppedRef.current = false;
    isListeningRef.current = true;
    setIsListening(true);

    try {
      recognitionRef.current.start();
      console.log('Speech recognition started');
    } catch (err: any) {
      // If already started, ignore the error
      if (err.message && err.message.includes('already started')) {
        console.log('Recognition already running');
      } else {
        console.error('Error starting recognition:', err);
        setError('Failed to start voice input');
        setIsListening(false);
        isListeningRef.current = false;
      }
    }
  }, [isListening]);

  const stopListening = useCallback(() => {
    if (!recognitionRef.current || !isListening) return;

    manuallyStoppedRef.current = true;
    isListeningRef.current = false;
    setIsListening(false);
    setInterimText('');

    try {
      recognitionRef.current.stop();
      console.log('Speech recognition stopped');
    } catch (err) {
      console.error('Error stopping recognition:', err);
    }
  }, [isListening]);

  return {
    isListening,
    interimText,
    isSupported,
    error,
    startListening,
    stopListening,
  };
}
