import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Timeline, TimelineItem } from './Timeline';

describe('Timeline', () => {
  it('renders items from items prop', () => {
    render(
      <Timeline
        items={[{ title: 'Step one', description: 'First step' }, { title: 'Step two' }]}
      />,
    );
    expect(screen.getByText('Step one')).toBeInTheDocument();
    expect(screen.getByText('Step two')).toBeInTheDocument();
  });

  it('renders children', () => {
    render(
      <Timeline>
        <TimelineItem title="Child item" />
      </Timeline>,
    );
    expect(screen.getByText('Child item')).toBeInTheDocument();
  });

  it('forwards ref', () => {
    const ref = createRef<HTMLOListElement>();
    render(<Timeline ref={ref} items={[{ title: 'A' }]} />);
    expect(ref.current).toBeInstanceOf(HTMLOListElement);
  });
});
