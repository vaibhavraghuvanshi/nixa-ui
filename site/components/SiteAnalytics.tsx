'use client';

import { Analytics } from '@vercel/analytics/next';

/** Counts visits. The live examples load `/preview/` in frames, which are not visits. */
export function SiteAnalytics() {
  return (
    <Analytics
      beforeSend={(event) =>
        new URL(event.url, window.location.origin).pathname.startsWith('/preview') ? null : event
      }
    />
  );
}
