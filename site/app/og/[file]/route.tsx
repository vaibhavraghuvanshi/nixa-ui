import { ImageResponse } from 'next/og';
import { components } from '../../../../src/docs/catalog';
import { guides, patterns } from '../../../lib/guides';
import { slugOf } from '../../../lib/slug';

/** Share cards, one for each page, drawn during the build. */
const cards: Record<string, { title: string; label: string }> = {
  home: {
    title: 'React components that wear your brand',
    label: `${components.length} components`,
  },
  docs: { title: 'Documentation', label: 'Docs' },
  components: { title: 'Components', label: `${components.length} components` },
  ...Object.fromEntries(
    guides.map(({ slug, title, section }) => [slug, { title, label: section }]),
  ),
  ...Object.fromEntries(
    patterns.map(({ slug, title }) => [`pattern-${slug}`, { title, label: 'Pattern' }]),
  ),
  ...Object.fromEntries(
    components.map(({ name, category }) => [slugOf(name), { title: name, label: category }]),
  ),
};

export const dynamic = 'force-static';
export const dynamicParams = false;
export const generateStaticParams = () =>
  Object.keys(cards).map((name) => ({ file: `${name}.png` }));

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { title, label } = cards[(await params).file.replace(/\.png$/, '')];
  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        width: '100%',
        height: '100%',
        padding: 80,
        color: '#ffffff',
        background: '#4f46e5',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 20, fontSize: 40 }}>
        <svg viewBox="0 0 32 32" width="64" height="64">
          <path
            d="M8 25V7l16 18V7"
            fill="none"
            stroke="#ffffff"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        Nixa UI
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ fontSize: title.length > 20 ? 88 : 128, lineHeight: 1, letterSpacing: -4 }}>
          {title}
        </div>
        <div style={{ fontSize: 36, color: '#e0e7ff' }}>{label}</div>
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
