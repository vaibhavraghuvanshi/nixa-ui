import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Breadcrumb } from './Breadcrumb';

describe('Breadcrumb', () => {
  it('renders items with links and current page', () => {
    render(
      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Products', href: '/products' },
          { label: 'Widget' },
        ]}
      />,
    );
    expect(screen.getByRole('navigation', { name: 'Breadcrumb' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
    expect(screen.getByText('Widget')).toHaveAttribute('aria-current', 'page');
  });

  it('forwards ref to the nav element', () => {
    const ref = createRef<HTMLElement>();
    render(<Breadcrumb ref={ref} items={[{ label: 'Home' }]} />);
    expect(ref.current?.tagName).toBe('NAV');
  });

  it('renders custom separator', () => {
    render(<Breadcrumb separator=">" items={[{ label: 'A', href: '/a' }, { label: 'B' }]} />);
    expect(screen.getByText('>')).toBeInTheDocument();
  });
});
