/* Both scripts are written at build time from our own strings, never from anything a visitor sends. */
/* eslint-disable @eslint-react/dom-no-dangerously-set-innerhtml */
'use client';

import { getThemeScript } from '../../src/hooks/useTheme';
import { THEME_STORAGE_KEY } from '../lib/site';

/** Sets the saved theme before the first paint. */
export function ThemeScript() {
  return (
    <script
      dangerouslySetInnerHTML={{ __html: getThemeScript({ storageKey: THEME_STORAGE_KEY }) }}
    />
  );
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
