import { useEffect, useRef } from 'react';

export const useScrollReveal = (options = {}) => {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observeSelector = '.reveal, .reveal-left, .reveal-right, .reveal-scale';

    const revealTarget = (target) => {
      target.classList.add('revealed');
    };

    const targets = options.children
      ? [element, ...element.querySelectorAll(observeSelector)]
      : [element];

    // Fallback when IntersectionObserver is unavailable
    if (typeof IntersectionObserver === 'undefined') {
      targets.forEach(revealTarget);
      return undefined;
    }

    // Rely strictly on IntersectionObserver callbacks (no synchronous getBoundingClientRect() forced reflow on mount)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top <= (entry.rootBounds?.bottom ?? 0)) {
            revealTarget(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: options.threshold ?? 0.01,
        rootMargin: options.rootMargin ?? '80px 0px 80px 0px'
      }
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [options.threshold, options.rootMargin, options.children]);

  return ref;
};
