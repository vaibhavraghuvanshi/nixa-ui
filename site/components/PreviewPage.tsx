'use client';

import { useSearchParams } from 'next/navigation';
import { ThemeProvider, type Theme } from '../../src';
import { previews } from '../.generated/previews';

function parseArgs(source: string | null): Record<string, unknown> {
  try {
    const args: unknown = JSON.parse(source ?? '{}');
    // Only the plain values the playground sends, since anyone can write this address
    return Object.fromEntries(
      Object.entries(args ?? {}).filter(([, value]) =>
        ['string', 'boolean'].includes(typeof value),
      ),
    );
  } catch {
    return {};
  }
}

const layouts = ['centered', 'padded', 'fullscreen'];

/** One story and nothing else. `StoryFrame` shows it in an iframe. */
export function PreviewPage() {
  const query = useSearchParams();
  const component = query.get('component') ?? '';
  const Story = Object.hasOwn(previews, component) ? previews[component] : undefined;
  const story = query.get('story');
  if (!Story || !story) return <p>There is no such preview.</p>;

  const layout = layouts.find((name) => name === query.get('layout')) ?? 'centered';
  const content = (
    <div id="preview" className={`preview-page preview-${layout}`}>
      <Story story={story} args={parseArgs(query.get('args'))} />
    </div>
  );
  const theme = query.get('theme');
  return theme === 'light' || theme === 'dark' ? (
    <ThemeProvider theme={theme as Theme} persist={false}>
      {content}
    </ThemeProvider>
  ) : (
    content
  );
}
