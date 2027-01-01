import { useEffect, useState, type RefCallback } from 'react';

export interface UseInViewOptions {
  /** Stay `true` after the first time. */
  once?: boolean;
  /** How much must be visible, from 0 to 1. */
  threshold?: number;
  /** Grows or shrinks the area that counts as visible, like a CSS margin. */
  rootMargin?: string;
}

/**
 * Whether an element is on screen. Returns a ref for the element and the
 * answer, which is `false` on the server.
 */
export function useInView<T extends Element = HTMLElement>({
  once = false,
  threshold = 0,
  rootMargin = '0px',
}: UseInViewOptions = {}): [ref: RefCallback<T>, inView: boolean] {
  const [node, setNode] = useState<T | null>(null);
  const [inView, setInView] = useState(false);
  const done = once && inView;

  useEffect(() => {
    if (!node || done) return;
    if (typeof IntersectionObserver === 'undefined') {
      // Better to show everything than to hide it for good
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => setInView(entries[entries.length - 1].isIntersecting),
      { threshold, rootMargin },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [node, done, threshold, rootMargin]);

  return [setNode, inView];
}
