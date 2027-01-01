import { Fragment } from 'react';
import { NewBadge } from '../../../../../src/docs/blocks/NewBadge';
import { packageName } from '../../../../../src/docs/blocks/package';
import { AccessibilityNotes, Code, KeyboardTable } from '../../../../../src/docs/blocks/shared';
import { components, findComponent } from '../../../../../src/docs/catalog';
import { DocPage, LinkCards, SectionHeading } from '../../../../components/DocPage';
import { ExampleView } from '../../../../components/ExampleView';
import { InstallCommand } from '../../../../components/InstallCommand';
import { PlaygroundView } from '../../../../components/PlaygroundView';
import { PropsTable } from '../../../../components/PropsTable';
import { readDoc } from '../../../../lib/docs';
import { pageMetadata } from '../../../../lib/metadata';
import { componentHref, guideHref } from '../../../../lib/site';
import { slugOf } from '../../../../lib/slug';

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;
export const generateStaticParams = () => components.map(({ name }) => ({ slug: slugOf(name) }));

const find = (slug: string) => components.find(({ name }) => slugOf(name) === slug)!;

export async function generateMetadata({ params }: Props) {
  const { name, description, category } = find((await params).slug);
  return pageMetadata({
    title: `React ${name} component`,
    heading: name,
    description: `${description} Live ${name} examples, props, theming and accessibility notes. Part of the ${category.toLowerCase()} components in Nixa UI.`,
    path: componentHref(name),
    image: slugOf(name),
  });
}

export default async function ComponentPage({ params }: Props) {
  const entry = find((await params).slug);
  const { name, description, isNew, parts = [], related = [], accessibility, keyboard } = entry;
  const doc = readDoc(name);
  const [first, ...examples] = doc.examples;
  const names = [name, ...parts];
  const importLine =
    names.length > 3
      ? `import {\n${names.map((item) => `  ${item},`).join('\n')}\n} from '${packageName}';`
      : `import { ${names.join(', ')} } from '${packageName}';`;

  const headings = [
    { id: 'installation', title: 'Installation' },
    { id: 'usage', title: 'Usage' },
    ...(examples.length ? [{ id: 'examples', title: 'Examples' }] : []),
    { id: 'properties', title: 'Properties' },
    { id: 'customization', title: 'Customization' },
    { id: 'accessibility', title: 'Accessibility' },
    { id: 'related', title: 'Related components' },
  ];

  return (
    <DocPage title={name} href={componentHref(name)} headings={headings}>
      <div className="title">
        <h1>{name}</h1>
        {isNew && <NewBadge />}
      </div>
      <p className="lead">{description}</p>
      {doc.playground ? (
        <PlaygroundView component={name} example={first} playground={doc.playground} />
      ) : (
        <ExampleView component={name} example={first} />
      )}

      <SectionHeading id="installation">Installation</SectionHeading>
      <InstallCommand />
      <p style={{ marginBlockStart: '1rem' }}>
        Import the stylesheet once, where your app starts. The{' '}
        <a href={guideHref('getting-started')}>installation guide</a> covers themes and server
        rendering.
      </p>
      <Code code={`import '${packageName}/styles.css';`} />

      <SectionHeading id="usage">Usage</SectionHeading>
      <Code code={importLine} />
      <Code code={first.code} maxHeight="24rem" />

      {examples.length > 0 && <SectionHeading id="examples">Examples</SectionHeading>}
      {examples.map((example) => (
        <Fragment key={example.id}>
          <h3 id={slugOf(example.id)}>
            <a href={`#${slugOf(example.id)}`}>{example.title}</a>
          </h3>
          {example.description && <p>{example.description}</p>}
          <ExampleView component={name} example={example} />
        </Fragment>
      ))}

      <SectionHeading id="properties">Properties</SectionHeading>
      {doc.props.map((table) => (
        <PropsTable key={table.name} table={table} titled={doc.props.length > 1} />
      ))}

      <SectionHeading id="customization">Customization</SectionHeading>
      {doc.customization ? (
        <>
          <p>
            Change CSS variables in a class of your own, loaded after the library’s stylesheet, and
            pass the class to the component.
          </p>
          <Code language="css" title="styles.css" code={doc.customization} />
          <Code code={`<${name} className="brand" />`} hideCopy />
        </>
      ) : (
        <p>
          {name} has no colours of its own. Set its look with its props, or style what you put
          inside it.
        </p>
      )}
      {doc.variables.length > 0 && (
        <p>
          It reads{' '}
          {doc.variables.map((variable, index) => (
            <Fragment key={variable}>
              {index > 0 && ', '}
              <code>{variable}</code>
            </Fragment>
          ))}
          .
        </p>
      )}
      <p>
        To change every component at once, see <a href={guideHref('theming')}>Theming</a>.
      </p>

      <SectionHeading id="accessibility">Accessibility</SectionHeading>
      <AccessibilityNotes notes={accessibility} />
      {keyboard && <KeyboardTable keys={keyboard} />}

      <SectionHeading id="related">Related components</SectionHeading>
      <LinkCards
        items={related.map((title) => ({
          title,
          description: findComponent(title)?.description,
          isNew: findComponent(title)?.isNew,
          href: componentHref(title),
        }))}
      />
    </DocPage>
  );
}
