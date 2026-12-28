import {
  Controls,
  DocsContext,
  Primary,
  Stories,
  Title,
  useOf,
} from '@storybook/addon-docs/blocks';
import { useContext, type ComponentProps, type MouseEvent, type ReactNode } from 'react';
import { version, name as packageName } from '../../../package.json';
import {
  Alert,
  Badge,
  CodeBlock,
  Kbd,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../index';
import { componentPath, findComponent } from '../catalog';
import styles from './blocks.module.css';

export { packageName, version };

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

const calloutTitles = { info: 'Note', success: 'Tip', warning: 'Watch out' } as const;

export function Callout({
  type = 'info',
  title,
  children,
}: {
  type?: keyof typeof calloutTitles;
  title?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className={`sb-unstyled ${styles.block}`}>
      <Alert variant={type} title={title ?? calloutTitles[type]}>
        {children}
      </Alert>
    </div>
  );
}

export function Code(props: ComponentProps<typeof CodeBlock>) {
  return (
    <div className={`sb-unstyled ${styles.block}`}>
      <CodeBlock {...props} />
    </div>
  );
}

/** A live example inside a guide. */
export function Demo({ children, padded = true }: { children: ReactNode; padded?: boolean }) {
  return (
    <div className={`sb-unstyled ${styles.demo} ${padded ? styles.demoPadded : ''}`}>
      {children}
    </div>
  );
}

export function KeyboardTable({ keys }: { keys: Array<[string, string]> }) {
  return (
    <div className={`sb-unstyled ${styles.block}`}>
      <Table size="sm">
        <TableHeader>
          <TableRow>
            <TableHead>Key</TableHead>
            <TableHead>What it does</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {keys.map(([combination, action]) => (
            <TableRow key={combination}>
              <TableCell>
                <span className={styles.keys}>
                  {combination.split(', ').map((key) => (
                    <Kbd key={key}>{key}</Kbd>
                  ))}
                </span>
              </TableCell>
              <TableCell>{action}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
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
      <Title />
      <ComponentHeader name={name} />
      <Primary />
      <Controls />
      <Stories title="Examples" includePrimary={false} />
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
  return <Badge variant="secondary">v{version}</Badge>;
}
