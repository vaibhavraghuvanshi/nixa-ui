'use client';

import { useState } from 'react';
import css from '../../tokens/tokens.css?raw';
import { Button, CopyButton, DataTable, SearchInput } from '../../index';
import styles from './blocks.module.css';

interface Token {
  name: string;
  light: string;
  dark: string;
}

/** Read straight from tokens.css, so these pages can't fall behind it. */
export const allTokens: Token[] = (() => {
  const source = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const read = (selector: RegExp) => {
    const found = new Map<string, string>();
    for (const [, selectors, body] of source.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
      if (!selector.test(selectors.trim())) continue;
      for (const [, name, value] of body.matchAll(/(--nixa-[\w-]+)\s*:\s*([^;]+);/g)) {
        if (!found.has(name)) found.set(name, value.replace(/\s+/g, ' ').trim());
      }
    }
    return found;
  };
  const light = read(/^:root/);
  const dark = read(/^\[data-theme='dark'\]/);
  return [...light].map(([name, value]) => ({ name, light: value, dark: dark.get(name) ?? value }));
})();

const byPrefix = (prefix: string) => allTokens.filter(({ name }) => name.startsWith(prefix));
const short = (name: string, prefix: string) => name.replace(prefix, '');

export function Swatches({ names }: { names: string[] }) {
  return (
    <div className={`sb-unstyled ${styles.swatches}`}>
      {names.map((name) => (
        <div key={name} className={styles.swatch}>
          <div className={styles.swatchColor} style={{ background: `var(--nixa-color-${name})` }} />
          {name}
          <code>--nixa-color-{name}</code>
        </div>
      ))}
    </div>
  );
}

export function TypeScale() {
  return (
    <div className={`sb-unstyled ${styles.rows}`}>
      {byPrefix('--nixa-font-size-')
        .reverse()
        .map(({ name, light }) => (
          <div key={name} className={styles.row}>
            <code className={styles.tokenName}>{short(name, '--nixa-')}</code>
            <span>{light}</span>
            <span className={styles.sample} style={{ fontSize: `var(${name})` }}>
              Build something people like
            </span>
          </div>
        ))}
    </div>
  );
}

export function ScaleTable({ kind }: { kind: 'space' | 'radius' | 'shadow' }) {
  const prefix = `--nixa-${kind}-`;
  return (
    <div className={`sb-unstyled ${styles.rows}`}>
      {byPrefix(prefix).map(({ name, light }) => (
        <div key={name} className={styles.row}>
          <code className={styles.tokenName}>{short(name, '--nixa-')}</code>
          <span>{kind === 'shadow' ? '' : light}</span>
          {kind === 'space' ? (
            <div className={styles.bar} style={{ width: `var(${name})` }} />
          ) : (
            <div
              className={styles.tile}
              style={
                kind === 'radius'
                  ? { borderRadius: `var(${name})` }
                  : { boxShadow: `var(${name})`, border: 'none' }
              }
            />
          )}
        </div>
      ))}
    </div>
  );
}

export function MotionTable() {
  const [run, setRun] = useState(0);
  return (
    <div className="sb-unstyled">
      <Button variant="outline" size="sm" onClick={() => setRun(run + 1)}>
        Play
      </Button>
      <div className={styles.rows}>
        {byPrefix('--nixa-duration-').map(({ name, light }) => (
          <div key={name} className={styles.row}>
            <code className={styles.tokenName}>{short(name, '--nixa-')}</code>
            <span>{light}</span>
            <div key={run} className={`${styles.track} ${run ? styles.trackPlaying : ''}`}>
              <div
                className={styles.runner}
                style={{
                  animationDuration: `var(${name})`,
                  animationTimingFunction: 'var(--nixa-ease-out)',
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function VariableTable() {
  const [query, setQuery] = useState('');
  const rows = allTokens.filter(({ name }) => name.includes(query.trim().toLowerCase()));
  return (
    <div className="sb-unstyled">
      <div className={styles.tokenToolbar}>
        <SearchInput
          aria-label="Filter variables"
          placeholder={`Filter ${allTokens.length} variables`}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onClear={() => setQuery('')}
        />
      </div>
      <DataTable
        size="sm"
        maxHeight="36rem"
        stickyHeader
        columns={[
          {
            key: 'name',
            header: 'Variable',
            render: ({ name }) => <code className={styles.tokenName}>{name}</code>,
          },
          {
            key: 'light',
            header: 'Light',
            render: ({ light }) => <code className={styles.tokenName}>{light}</code>,
          },
          {
            key: 'dark',
            header: 'Dark',
            render: ({ light, dark }) =>
              light === dark ? 'Same' : <code className={styles.tokenName}>{dark}</code>,
          },
          {
            key: 'copy',
            header: 'Copy',
            width: '4rem',
            render: ({ name }) => <CopyButton value={`var(${name})`} label={`Copy ${name}`} />,
          },
        ]}
        data={rows}
        getRowId={({ name }) => name}
        emptyMessage="No variables match"
      />
    </div>
  );
}
