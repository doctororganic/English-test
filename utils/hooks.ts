/**
 * Custom React hooks for common functionality
 */

import { useEffect, useRef } from 'react';

/**
 * Hook to handle cleanup of speech synthesis
 */
export const useSpeechSynthesisCleanup = (): void => {
  useEffect(() => {
    return () => {
      if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);
};

/**
 * Hook to handle escape key press
 */
export const useEscapeKey = (callback: () => void): void => {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        callback();
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [callback]);
};

/**
 * Hook to get previous value (useful for comparisons)
 */
export const usePrevious = <T>(value: T): T | undefined => {
  const ref = useRef<T>();
  useEffect(() => {
    ref.current = value;
  });
  return ref.current;
};
