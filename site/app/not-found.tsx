import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <main className="doc doc-wide">
      <div className="prose">
        <h1>There is no page here</h1>
        <p className="lead">The address may have changed, or it may have a typo.</p>
        <p>
          <Link href="/docs/components/">See all components</Link>, or{' '}
          <Link href="/">go to the home page</Link>.
        </p>
      </div>
    </main>
  );
}
