/**
 * Security utilities for input validation and sanitization
 */

import { LIMITS, STORAGE_KEYS } from './constants';

/**
 * Sanitizes HTML content to prevent XSS attacks
 */
export const sanitizeHtml = (input: string): string => {
  const div = document.createElement('div');
  div.textContent = input;
  return div.innerHTML;
};

/**
 * Validates and sanitizes user input text
 */
export const sanitizeText = (input: string): string => {
  if (typeof input !== 'string') {
    return '';
  }
  // Remove potentially dangerous characters and trim
  return input
    .replace(/[<>]/g, '') // Remove angle brackets
    .trim()
    .slice(0, LIMITS.MAX_TEXT_LENGTH); // Limit length to prevent DoS
};

/**
 * Validates question ID format
 */
export const isValidQuestionId = (id: string): boolean => {
  return typeof id === 'string' && /^[a-z0-9-]+$/i.test(id) && id.length <= LIMITS.MAX_QUESTION_ID_LENGTH;
};

/**
 * Validates exam ID format
 */
export const isValidExamId = (id: string): boolean => {
  return typeof id === 'string' && /^[a-z0-9-]+$/i.test(id) && id.length <= LIMITS.MAX_EXAM_ID_LENGTH;
};

/**
 * Creates a simple hash for localStorage validation
 */
export const createStorageHash = (value: string): string => {
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    const char = value.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  return hash.toString(36);
};

/**
 * Validates localStorage subscription status with integrity check
 */
export const validateSubscriptionStatus = (): boolean => {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.SUBSCRIPTION);
    const hash = localStorage.getItem(STORAGE_KEYS.SUBSCRIPTION_HASH);
    
    if (stored === 'true' && hash) {
      // Verify integrity
      const expectedHash = createStorageHash('true');
      return hash === expectedHash;
    }
    return false;
  } catch (error) {
    console.error('Error validating subscription status:', error);
    return false;
  }
};

/**
 * Sets subscription status with integrity check
 */
export const setSubscriptionStatus = (value: boolean): void => {
  try {
    const stringValue = value.toString();
    const hash = createStorageHash(stringValue);
    localStorage.setItem(STORAGE_KEYS.SUBSCRIPTION, stringValue);
    localStorage.setItem(STORAGE_KEYS.SUBSCRIPTION_HASH, hash);
  } catch (error) {
    console.error('Error setting subscription status:', error);
  }
};
