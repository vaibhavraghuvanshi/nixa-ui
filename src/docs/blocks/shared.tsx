'use client';

/* Blocks for the guides. Nothing here needs Storybook, because the website renders the guides too. */
import type { ComponentProps, ReactNode } from 'react';
import {
  Alert,
  CodeBlock,
  Kbd,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../index';
import styles from './blocks.module.css';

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

/** Turns `code` in backticks into code. The notes use nothing else. */
export function InlineCode({ children }: { children: string }) {
  return children
    .split('`')
    .map((part, index) => (index % 2 ? <code key={index}>{part}</code> : part));
}

export function AccessibilityNotes({ notes }: { notes: string[] }) {
  return (
    <ul className={`sb-unstyled ${styles.notes}`}>
      {notes.map((note) => (
        <li key={note}>
          <InlineCode>{note}</InlineCode>
        </li>
      ))}
    </ul>
  );
}
