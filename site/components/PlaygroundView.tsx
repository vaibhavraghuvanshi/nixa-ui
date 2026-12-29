'use client';

import { useState } from 'react';
import { Button, ErrorBoundary, Select, Switch } from '../../src';
import { packageName } from '../../src/docs/blocks/package';
import { elementSource } from '../lib/jsx';
import type { Example, Playground } from '../lib/types';
import { ExampleView } from './ExampleView';
import styles from './ExampleView.module.css';

type Values = Record<string, string | boolean>;

/** The first example, with a control for each prop that has a fixed set of values. */
export function PlaygroundView({
  component,
  example,
  playground,
}: {
  component: string;
  example: Example;
  playground: Playground;
}) {
  const [values, setValues] = useState<Values>({});
  const changed = Object.keys(values).length > 0;

  const props = { ...playground.props };
  for (const [name, value] of Object.entries(values)) {
    props[name] = typeof value === 'boolean' ? String(value) : `'${value}'`;
    if (value === false && !(name in playground.props)) delete props[name];
  }
  // The sample's own imports and helpers still apply, so only the element changes
  const element = elementSource(component, props, playground.children);
  const code = changed
    ? `import { ${component} } from '${packageName}';\n\n${element}`
    : example.code;

  return (
    <ErrorBoundary resetKeys={[values]}>
      <ExampleView
        // Props such as `defaultOpen` are only read once
        key={JSON.stringify(values)}
        component={component}
        example={example}
        args={values}
        code={code}
      />
      <fieldset className={styles.controls}>
        <legend className={styles.controlsTitle}>Try the props</legend>
        {playground.controls.map(({ name, options, initial }) =>
          options ? (
            <Select
              key={name}
              label={name}
              size="sm"
              fullWidth
              value={String(values[name] ?? initial ?? '')}
              onChange={(event) => setValues({ ...values, [name]: event.target.value })}
              options={[
                ...(initial === undefined ? [{ value: '', label: 'Not set', disabled: true }] : []),
                ...options.map((option) => ({ value: option, label: option })),
              ]}
            />
          ) : (
            <div key={name} className={styles.switch}>
              <Switch
                size="sm"
                label={name}
                checked={Boolean(values[name] ?? initial)}
                onCheckedChange={(checked) => setValues({ ...values, [name]: checked })}
              />
            </div>
          ),
        )}
        {changed && (
          <div className={styles.reset}>
            <Button size="sm" variant="outline" onClick={() => setValues({})}>
              Reset
            </Button>
          </div>
        )}
      </fieldset>
    </ErrorBoundary>
  );
}
