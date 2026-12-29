import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { TreeView } from './TreeView';
import type { TreeNodeData } from './TreeView.types';

const sampleNodes: TreeNodeData[] = [
  {
    id: 'src',
    label: 'src',
    children: [
      {
        id: 'components',
        label: 'components',
        children: [
          { id: 'button', label: 'Button.tsx' },
          { id: 'input', label: 'Input.tsx' },
        ],
      },
      { id: 'index', label: 'index.ts' },
    ],
  },
  {
    id: 'package',
    label: 'package.json',
  },
];

const meta: Meta<typeof TreeView> = {
  title: 'Components/Data/TreeView',
  component: TreeView,
  tags: ['autodocs'],
  parameters: {
    // A branch is named by its own label. axe expects the text of everything inside it too.
    a11y: { config: { rules: [{ id: 'label-content-name-mismatch', enabled: false }] } },
  },
};

export default meta;
type Story = StoryObj<typeof TreeView>;

export const Default: Story = {
  render: function DefaultStory() {
    const [expandedIds, setExpandedIds] = useState(['src', 'components']);
    const [selectedId, setSelectedId] = useState('button');

    return (
      <TreeView
        nodes={sampleNodes}
        expandedIds={expandedIds}
        onExpandedChange={setExpandedIds}
        selectedId={selectedId}
        onSelect={setSelectedId}
        aria-label="Files"
        style={{ width: '16rem' }}
      />
    );
  },
};

export const Uncontrolled: Story = {
  args: {
    nodes: sampleNodes,
    defaultExpandedIds: ['src'],
    defaultSelectedId: 'index',
    'aria-label': 'Files',
    style: { width: '16rem' },
  },
};
