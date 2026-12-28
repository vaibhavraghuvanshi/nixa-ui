import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Portal } from './Portal';

describe('Portal', () => {
  it('renders children into document.body', () => {
    render(
      <Portal>
        <span>Portaled content</span>
      </Portal>,
    );

    expect(screen.getByText('Portaled content')).toBeInTheDocument();
    expect(document.body.contains(screen.getByText('Portaled content'))).toBe(true);
  });

  it('renders into a custom container', () => {
    const container = document.createElement('div');
    document.body.appendChild(container);

    render(
      <Portal container={container}>
        <span>Custom container</span>
      </Portal>,
    );

    expect(container).toHaveTextContent('Custom container');

    document.body.removeChild(container);
  });
});
