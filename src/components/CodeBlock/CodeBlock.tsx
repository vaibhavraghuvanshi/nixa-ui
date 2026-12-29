import {
  forwardRef,
  useMemo,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import { cn } from '../../utils/cn';
import { CopyButton } from '../CopyButton';
import { highlight } from './highlight';
import styles from './CodeBlock.module.css';

export interface CodeBlockProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** The code to show. */
  code: string;
  /** `tsx`, `css`, `bash`, `json`… `text` turns colours off. */
  language?: string;
  /** File name or caption in a bar above the code. */
  title?: ReactNode;
  /** Number the lines. */
  showLineNumbers?: boolean;
  /** Hide the copy button. */
  hideCopy?: boolean;
  /** Scroll inside the block past this height. */
  maxHeight?: CSSProperties['maxHeight'];
}

export const CodeBlock = forwardRef<HTMLDivElement, CodeBlockProps>(
  (
    {
      code,
      language = 'tsx',
      title,
      showLineNumbers = false,
      hideCopy = false,
      maxHeight,
      className,
      ...rest
    },
    ref,
  ) => {
    const source = code.replace(/^\n+/, '').trimEnd();
    const tokens = useMemo(() => highlight(source, language), [source, language]);
    const copy = !hideCopy && <CopyButton value={source} label="Copy code" />;

    return (
      <div ref={ref} className={cn(styles.root, className)} {...rest}>
        {title && (
          <div className={styles.header}>
            <span className={styles.title}>{title}</span>
            {copy}
          </div>
        )}
        <div className={styles.body}>
          {/* Focusable so keyboards can scroll long lines */}
          <pre className={styles.pre} style={{ maxHeight }} tabIndex={0}>
            {showLineNumbers && (
              <span className={styles.gutter} aria-hidden="true">
                {source
                  .split('\n')
                  .map((_, index) => index + 1)
                  .join('\n')}
              </span>
            )}
            <code className={styles.code}>
              {tokens.map((token, index) =>
                token.kind === 'plain' ? (
                  token.text
                ) : (
                  <span key={index} className={styles[token.kind]}>
                    {token.text}
                  </span>
                ),
              )}
            </code>
          </pre>
          {!title && copy && <div className={styles.floatingCopy}>{copy}</div>}
        </div>
      </div>
    );
  },
);

CodeBlock.displayName = 'CodeBlock';
