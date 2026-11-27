import { useEffect, useRef, useState } from 'react';

/**
 * useReveal
 * Clean, native IntersectionObserver hook for scroll-triggered reveals.
 * Observes the element, triggers once when it enters the viewport, then unobserves.
 * Respects prefers-reduced-motion: reduce by revealing immediately.
 */
export function useReveal(options = {}) {
  const ref = useRef(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // Check prefers-reduced-motion
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsRevealed(true);
      return;
    }

    // Default options
    const observerOptions = {
      root: null,
      rootMargin: options.rootMargin || '0px 0px -50px 0px',
      threshold: options.threshold || 0.15
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsRevealed(true);
        observer.unobserve(entry.target);
      }
    }, observerOptions);

    observer.observe(node);

    return () => {
      if (node) observer.unobserve(node);
      observer.disconnect();
    };
  }, [options.rootMargin, options.threshold]);

  return [ref, isRevealed];
}

export default useReveal;
