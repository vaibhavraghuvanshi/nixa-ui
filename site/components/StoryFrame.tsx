'use client';

import { useEffect, useRef, useState } from 'react';
import type { Example } from '../lib/types';
import styles from './ExampleView.module.css';

const maxHeight = 640;

/** A story in a page of its own, at `/preview/`. */
export function StoryFrame({
  component,
  example,
  args,
  theme,
  width,
}: {
  component: string;
  example: Example;
  args?: Record<string, unknown>;
  /** Left out, the frame follows the theme of the site. */
  theme?: string;
  width?: number;
}) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [contentHeight, setContentHeight] = useState(0);

  const query = new URLSearchParams({ component, story: example.id, layout: example.layout });
  if (theme) query.set('theme', theme);
  if (args && Object.keys(args).length) query.set('args', JSON.stringify(args));

  useEffect(() => {
    const element = frame.current;
    if (!element) return;
    let observer: ResizeObserver | undefined;
    const watch = () => {
      observer?.disconnect();
      const content = element.contentDocument?.getElementById('preview');
      if (!content) return;
      observer = new ResizeObserver(() => setContentHeight(content.scrollHeight));
      observer.observe(content);
    };
    watch();
    element.addEventListener('load', watch);
    return () => {
      observer?.disconnect();
      element.removeEventListener('load', watch);
    };
  }, []);

  return (
    <iframe
      ref={frame}
      className={styles.frame}
      title={`${example.title} preview`}
      src={`/preview/?${query}`}
      loading="lazy"
      data-sized={width ? '' : undefined}
      style={{
        width: width ?? '100%',
        height: example.height ?? Math.min(maxHeight, Math.max(160, contentHeight)),
      }}
    />
  );
}
