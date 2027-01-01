import {
  Controls,
  DocsContext,
  Primary,
  Stories,
  Title,
  useOf,
} from '@storybook/addon-docs/blocks';
import { useContext, type ComponentProps, type MouseEvent } from 'react';
import { Badge, CodeBlock } from '../../index';
import { componentPath, findComponent } from '../catalog';
import { NewBadge } from './NewBadge';
import { packageName, packageVersion } from './package';
import { AccessibilityNotes, KeyboardTable } from './shared';
import styles from './blocks.module.css';

export { packageName };
export * from './shared';

/** A link to another page of these docs. */
export function DocLink({ to, onClick, ...rest }: { to: string } & ComponentProps<'a'>) {
  const context = useContext(DocsContext);
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    // Let modified clicks open a tab. Otherwise move within Storybook, without a reload.
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    context.channel.emit('navigateUrl', to, {});
  };
  // `./` keeps links working when the site is hosted under a path
  return <a href={`./${to}`} target="_top" onClick={handleClick} {...rest} />;
}

export function useDocsNavigate() {
  const context = useContext(DocsContext);
  return (to: string) => context.channel.emit('navigateUrl', to, {});
}

function ComponentHeader({ name }: { name: string }) {
  const entry = findComponent(name);
  const names = [name, ...(entry?.parts ?? [])];
  return (
    <div className="sb-unstyled">
      {entry && <p className={styles.lead}>{entry.description}</p>}
      <CodeBlock
        code={
          names.length > 3
            ? `import {\n${names.map((item) => `  ${item},`).join('\n')}\n} from '${packageName}';`
            : `import { ${names.join(', ')} } from '${packageName}';`
        }
      />
    </div>
  );
}

/** Layout of every generated component page. */
export function ComponentPage() {
  const resolved = useOf('meta', ['meta']);
  const name = resolved.preparedMeta.title.split('/').pop() ?? '';
  const entry = findComponent(name);

  return (
    <>
      <div className={styles.title}>
        <Title />
        {entry?.isNew && <NewBadge />}
      </div>
      <ComponentHeader name={name} />
      <Primary />
      <Controls />
      <Stories title="Examples" includePrimary={false} />
      {entry && (
        <>
          <h2 className="sbdocs sbdocs-h2" id="accessibility">
            Accessibility
          </h2>
          <AccessibilityNotes notes={entry.accessibility} />
        </>
      )}
      {entry?.keyboard && (
        <>
          <h2 className="sbdocs sbdocs-h2" id="keyboard">
            Keyboard
          </h2>
          <KeyboardTable keys={entry.keyboard} />
        </>
      )}
      {entry?.related && (
        <>
          <h2 className="sbdocs sbdocs-h2" id="related">
            Related
          </h2>
          <ul className={`sb-unstyled ${styles.related}`}>
            {entry.related.map((related) => (
              <li key={related}>
                <DocLink to={componentPath(related)} className={styles.relatedLink}>
                  <strong>{related}</strong>
                  <span>{findComponent(related)?.description}</span>
                </DocLink>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}

export function VersionBadge() {
  return <Badge variant="secondary">v{packageVersion}</Badge>;
}
