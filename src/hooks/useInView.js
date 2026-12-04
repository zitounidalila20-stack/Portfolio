import { useEffect, useRef, useState } from 'react';

/**
 * Hook that tracks whether an element is in the viewport using an
 * IntersectionObserver. Respects the rendered threshold and can trigger once.
 */
export function useInView({ threshold = 0.12, triggerOnce = true, rootMargin = '0px 0px -10% 0px' } = {}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            if (triggerOnce) observer.disconnect();
          } else if (!triggerOnce) {
            setVisible(false);
          }
        });
      },
      { threshold, rootMargin },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold, triggerOnce, rootMargin]);

  return [ref, visible];
}
