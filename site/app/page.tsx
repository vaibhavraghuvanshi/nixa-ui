import { packageVersion } from '../../src/docs/blocks/package';
import { components } from '../../src/docs/catalog';
import { JsonLd } from '../components/InlineScript';
import { Landing } from '../components/Landing';
import { pageMetadata } from '../lib/metadata';
import { siteName, siteUrl } from '../lib/site';

const description = `${components.length} accessible React components in TypeScript. Theme them with CSS variables and ship only what you import.`;
const title = 'Nixa UI: React components that wear your brand';

export const metadata = {
  ...pageMetadata({
    title,
    heading: 'React components that wear your brand',
    description,
    path: '/',
    image: 'home',
  }),
  title: { absolute: title },
};

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'SoftwareSourceCode',
          name: siteName,
          description,
          url: siteUrl,
          programmingLanguage: 'TypeScript',
          runtimePlatform: 'React',
          license: 'https://opensource.org/licenses/MIT',
          version: packageVersion,
        }}
      />
      <Landing version={packageVersion} />
    </>
  );
}
