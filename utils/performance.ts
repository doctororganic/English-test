/**
 * Performance utilities
 */

/**
 * Request animation frame throttle for scroll/resize handlers
 */
export const rafThrottle = <T extends (...args: any[]) => any>(
  func: T
): ((...args: Parameters<T>) => void) => {
  let rafId: number | null = null;

  return function executedFunction(...args: Parameters<T>) {
    if (rafId === null) {
      rafId = requestAnimationFrame(() => {
        func(...args);
        rafId = null;
      });
    }
  };
};

/**
 * Check if code is running in production
 */
export const isProduction = (): boolean => {
  return process.env.NODE_ENV === 'production';
};

/**
 * Safe scrollIntoView with error handling
 */
export const safeScrollIntoView = (
  element: HTMLElement | null,
  options?: ScrollIntoViewOptions
): void => {
  if (!element) return;

  try {
    element.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
      ...options,
    });
  } catch (error) {
    // Fallback for browsers that don't support smooth scroll
    if (element) {
      element.scrollIntoView();
    }
  }
};
