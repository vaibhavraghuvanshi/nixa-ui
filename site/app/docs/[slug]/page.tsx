import { DocPage } from '../../../components/DocPage';
import { readHeadings } from '../../../lib/docs';
import { guideContent } from '../../../lib/guide-content';
import { guides } from '../../../lib/guides';
import { pageMetadata } from '../../../lib/metadata';
import { guideHref } from '../../../lib/site';

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;
export const generateStaticParams = () => guides.map(({ slug }) => ({ slug }));

const find = (slug: string) => guides.find((guide) => guide.slug === slug)!;

export async function generateMetadata({ params }: Props) {
  const { title, description, slug } = find((await params).slug);
  return pageMetadata({ title, description, path: guideHref(slug), image: slug });
}

export default async function GuidePage({ params }: Props) {
  const { title, slug, file } = find((await params).slug);
  const { default: Content } = await guideContent[slug]();
  return (
    <DocPage title={title} href={guideHref(slug)} headings={readHeadings(file)}>
      <Content />
    </DocPage>
  );
}
