import type { ComponentProps, ComponentType } from 'react';
import { headingId } from './lib/docs';

function Heading2({ children, ...rest }: ComponentProps<'h2'>) {
  const id = headingId(String(children));
  return (
    <h2 id={id} {...rest}>
      <a href={`#${id}`}>{children}</a>
    </h2>
  );
}

function ScrollingTable(props: ComponentProps<'table'>) {
  return (
    <div className="table-scroll" tabIndex={0} role="region" aria-label="Table">
      <table {...props} />
    </div>
  );
}

/** How the shared guides look on the website. */
export function useMDXComponents(): Record<string, ComponentType<never>> {
  return { h2: Heading2, table: ScrollingTable };
}
