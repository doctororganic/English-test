/**
 * Application constants
 */

export const STORAGE_KEYS = {
  SUBSCRIPTION: 'kuwait_exams_subscribed',
  SUBSCRIPTION_HASH: 'kuwait_exams_subscribed_hash',
} as const;

export const ROUTES = {
  SUBSCRIPTION_FORM: 'https://docs.google.com/forms/d/e/1FAIpQLScdZUjA4nsWqdFKXLDLi15EF7oLeTtpqbxQl7FDqAQZ81agSQ/viewform?usp=header',
  EXPERT_BOOKING_FORM: 'https://docs.google.com/forms/d/e/1FAIpQLScdZUjA4nsWqdFKXLDLi15EF7oLeTtpqbxQl7FDqAQZ81agSQ/viewform?usp=header',
} as const;

export const LIMITS = {
  MAX_TEXT_LENGTH: 10000,
  MAX_TRANSLATION_LENGTH: 500,
  MAX_TRANSLATION_RESULT_LENGTH: 2000,
  MAX_CACHE_SIZE: 100,
  MAX_REQUESTS_PER_MINUTE: 10,
  MAX_QUESTION_ID_LENGTH: 100,
  MAX_EXAM_ID_LENGTH: 100,
} as const;

export const TIMEOUTS = {
  SCROLL_DELAY: 100,
  DEBOUNCE_DELAY: 300,
} as const;
