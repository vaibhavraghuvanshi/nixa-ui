import { DocPage } from '../../../../components/DocPage';
import { ExampleView } from '../../../../components/ExampleView';
import { readDoc } from '../../../../lib/docs';
import { patterns } from '../../../../lib/guides';
import { pageMetadata } from '../../../../lib/metadata';
import { patternHref } from '../../../../lib/site';

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;
export const generateStaticParams = () => patterns.map(({ slug }) => ({ slug }));

const find = (slug: string) => patterns.find((pattern) => pattern.slug === slug)!;

export async function generateMetadata({ params }: Props) {
  const { title, description, slug } = find((await params).slug);
  return pageMetadata({
    title: `${title} pattern`,
    heading: title,
    description: `${description} Built with Nixa UI, with code to copy.`,
    path: patternHref(slug),
    image: `pattern-${slug}`,
  });
}

export default async function PatternPage({ params }: Props) {
  const { name, title, description, slug } = find((await params).slug);
  const { examples } = readDoc(name);
  return (
    <DocPage title={title} href={patternHref(slug)} wide>
      <h1>{title}</h1>
      <p className="lead">{description}</p>
      {examples.map((example) => (
        // A whole screen, so it gets a frame and a sensible height
        <ExampleView
          key={example.id}
          component={name}
          example={{ ...example, framed: true, height: '40rem' }}
        />
      ))}
      {examples.map(
        (example) => example.description && <p key={example.id}>{example.description}</p>,
      )}
    </DocPage>
  );
}
