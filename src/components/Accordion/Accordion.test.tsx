import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from './Accordion';

describe('Accordion', () => {
  it('toggles content on trigger click', async () => {
    render(
      <Accordion type="single">
        <AccordionItem value="one">
          <AccordionTrigger>One</AccordionTrigger>
          <AccordionContent>Panel one</AccordionContent>
        </AccordionItem>
      </Accordion>,
    );

    const trigger = screen.getByRole('button', { name: /one/i });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Panel one')).toBeVisible();
  });

  it('forwards ref', () => {
    const ref = createRef<HTMLDivElement>();
    render(<Accordion ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
