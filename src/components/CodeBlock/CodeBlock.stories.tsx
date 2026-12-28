import type { Meta, StoryObj } from '@storybook/react-vite';
import { CodeBlock } from './CodeBlock';

const meta: Meta<typeof CodeBlock> = {
  title: 'Components/Display/CodeBlock',
  component: CodeBlock,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof CodeBlock>;

const code = `import { useState } from 'react';

export function Counter() {
  const [count, setCount] = useState(0); // starts at zero
  return <button onClick={() => setCount(count + 1)}>Clicked {count} times</button>;
}`;

export const Default: Story = { args: { code } };

export const WithTitle: Story = { args: { code, title: 'Counter.tsx', showLineNumbers: true } };

export const Shell: Story = { args: { code: 'npm install react react-dom', language: 'bash' } };

export const Scrolling: Story = {
  args: {
    code: Array.from({ length: 30 }, (_, i) => `const line${i} = ${i};`).join('\n'),
    maxHeight: 180,
    showLineNumbers: true,
  },
};
