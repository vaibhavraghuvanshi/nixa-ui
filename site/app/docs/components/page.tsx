import { Fragment } from 'react';
import { catalog, components } from '../../../../src/docs/catalog';
import { DocPage, LinkCards, SectionHeading } from '../../../components/DocPage';
import { pageMetadata } from '../../../lib/metadata';
import { componentHref } from '../../../lib/site';

export const metadata = pageMetadata({
  title: 'React components',
  heading: 'Components',
  description: `All ${components.length} Nixa UI components: buttons, forms, navigation, tables, dialogs and more, each with live examples, props and accessibility notes.`,
  path: '/docs/components/',
  image: 'components',
});

export default function ComponentsPage() {
  return (
    <DocPage title="Components" href="/docs/components/" wide>
      <h1>Components</h1>
      <p className="lead">
        All {components.length}, by what they are for. Every page has live examples you can copy.
      </p>
      {catalog.map((category) => (
        <Fragment key={category.name}>
          <SectionHeading id={category.name.toLowerCase()}>{category.name}</SectionHeading>
          <p>{category.description}</p>
          <LinkCards
            items={category.components.map(({ name, description, isNew }) => ({
              title: name,
              description,
              isNew,
              href: componentHref(name),
            }))}
          />
        </Fragment>
      ))}
    </DocPage>
  );
}
