import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Tooltip } from './Tooltip';
import { Button } from '../Button';

describe('Tooltip', () => {
  it('shows tooltip on hover', async () => {
    render(
      <Tooltip content="Tooltip text" delayMs={0}>
        <Button>Trigger</Button>
      </Tooltip>,
    );
    await userEvent.hover(screen.getByRole('button', { name: 'Trigger' }));
    expect(await screen.findByRole('tooltip')).toHaveTextContent('Tooltip text');
  });

  it('forwards ref to wrapper', () => {
    const ref = createRef<HTMLSpanElement>();
    render(
      <Tooltip ref={ref} content="Tip">
        <button type="button">Btn</button>
      </Tooltip>,
    );
    expect(ref.current).toBeInstanceOf(HTMLSpanElement);
  });
});
