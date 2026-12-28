import { createRef, type SVGProps } from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Icon } from './Icon';

const SampleIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg {...props} data-testid="svg-icon" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10" />
  </svg>
);

describe('Icon', () => {
  it('renders svg children', () => {
    render(
      <Icon>
        <SampleIcon />
      </Icon>,
    );
    expect(screen.getByTestId('svg-icon')).toBeInTheDocument();
  });

  it('forwards ref', () => {
    const ref = createRef<HTMLSpanElement>();
    render(
      <Icon ref={ref}>
        <SampleIcon />
      </Icon>,
    );
    expect(ref.current).toBeInstanceOf(HTMLSpanElement);
  });

  it('applies size to svg and aria-label when label is provided', () => {
    render(
      <Icon label="Settings" size="lg">
        <SampleIcon />
      </Icon>,
    );
    expect(screen.getByLabelText('Settings')).toBeInTheDocument();
    expect(screen.getByTestId('svg-icon')).toHaveStyle({ width: '1.5rem', height: '1.5rem' });
  });
});
