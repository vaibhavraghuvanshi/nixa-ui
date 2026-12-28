import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import {
  Alert,
  Button,
  Card,
  EmptyState,
  List,
  ListItem,
  SegmentedControl,
  Skeleton,
  Stack,
} from '../../index';
import { FolderIcon } from '../../internal/icons';

const meta: Meta = {
  title: 'Patterns/Loading, Empty and Error',
  parameters: { layout: 'fullscreen' },
};

export default meta;
type Story = StoryObj;

type State = 'loading' | 'empty' | 'error' | 'ready';

function Files({ state, onRetry }: { state: State; onRetry: () => void }) {
  if (state === 'loading') {
    return (
      <Stack gap={4} role="status" aria-label="Loading files" style={{ padding: '1rem' }}>
        <Skeleton height="2.5rem" />
        <Skeleton height="2.5rem" />
        <Skeleton height="2.5rem" />
      </Stack>
    );
  }
  if (state === 'error') {
    return (
      <Alert
        variant="danger"
        title="Couldn't load your files"
        actions={
          <Button size="sm" variant="outline" onClick={onRetry}>
            Try again
          </Button>
        }
      >
        Check your connection.
      </Alert>
    );
  }
  if (state === 'empty') {
    return (
      <EmptyState
        icon={<FolderIcon />}
        title="No files yet"
        description="Files you upload show up here."
        action={<Button variant="primary">Upload a file</Button>}
      />
    );
  }
  return (
    <List>
      <ListItem title="Budget.xlsx" description="Edited yesterday" href="#budget" />
      <ListItem title="Brand guide.pdf" description="Edited last week" href="#brand" />
      <ListItem title="Launch plan.docx" description="Edited in May" href="#launch" />
    </List>
  );
}

function DataStatesDemo() {
  const [state, setState] = useState<State>('loading');
  return (
    <div style={{ maxWidth: 560, margin: '0 auto', padding: '2rem 1rem' }}>
      <Stack gap={4}>
        <SegmentedControl
          aria-label="State"
          options={['loading', 'empty', 'error', 'ready'].map((value) => ({
            value,
            label: value[0].toUpperCase() + value.slice(1),
          }))}
          value={state}
          onChange={(value) => setState(value as State)}
        />
        <Card padding={2}>
          <Files state={state} onRetry={() => setState('ready')} />
        </Card>
      </Stack>
    </div>
  );
}

/** Design all four. People see the first three when things aren't going well. */
export const DataStates: Story = { render: () => <DataStatesDemo /> };
