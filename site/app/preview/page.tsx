import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PreviewPage } from '../../components/PreviewPage';

export const metadata: Metadata = { title: 'Preview', robots: { index: false, follow: false } };

export default function Page() {
  return (
    <Suspense>
      <PreviewPage />
    </Suspense>
  );
}
