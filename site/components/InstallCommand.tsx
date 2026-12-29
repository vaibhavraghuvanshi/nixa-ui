'use client';

import { useState } from 'react';
import { CodeBlock, SegmentedControl } from '../../src';
import { packageName } from '../../src/docs/blocks/package';

const commands: Record<string, string> = {
  npm: 'npm install',
  pnpm: 'pnpm add',
  yarn: 'yarn add',
  bun: 'bun add',
};

export function InstallCommand() {
  const [manager, setManager] = useState('npm');
  return (
    <div style={{ display: 'grid', gap: 'var(--nixa-space-3)', justifyItems: 'start' }}>
      <SegmentedControl
        aria-label="Package manager"
        size="sm"
        options={Object.keys(commands).map((value) => ({ value, label: value }))}
        value={manager}
        onChange={setManager}
      />
      <CodeBlock
        language="bash"
        code={`${commands[manager]} ${packageName}`}
        style={{ inlineSize: '100%' }}
      />
    </div>
  );
}
