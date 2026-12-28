import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { TreeView } from './TreeView';
import type { TreeNodeData } from './TreeView.types';

const nodes: TreeNodeData[] = [
  {
    id: 'root',
    label: 'Root',
    children: [
      { id: 'child-a', label: 'Child A' },
      { id: 'child-b', label: 'Child B' },
    ],
  },
];

describe('TreeView', () => {
  it('renders tree with role tree', () => {
    render(<TreeView nodes={nodes} defaultExpandedIds={['root']} />);
    expect(screen.getByRole('tree')).toBeInTheDocument();
    expect(screen.getByText('Root')).toBeInTheDocument();
    expect(screen.getByText('Child A')).toBeInTheDocument();
  });

  it('expands and collapses nodes', () => {
    render(<TreeView nodes={nodes} defaultExpandedIds={[]} />);
    expect(screen.queryByText('Child A')).not.toBeInTheDocument();
    fireEvent.click(screen.getByLabelText('Expand'));
    expect(screen.getByText('Child A')).toBeInTheDocument();
    fireEvent.click(screen.getByLabelText('Collapse'));
    expect(screen.queryByText('Child A')).not.toBeInTheDocument();
  });

  it('calls onSelect when node clicked', () => {
    const onSelect = vi.fn();
    render(<TreeView nodes={nodes} defaultExpandedIds={['root']} onSelect={onSelect} />);
    fireEvent.click(screen.getByText('Child B'));
    expect(onSelect).toHaveBeenCalledWith('child-b');
  });

  it('forwards ref', () => {
    const ref = createRef<HTMLDivElement>();
    render(<TreeView ref={ref} nodes={nodes} />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
