import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Table, TableBody, TableCell, TableRow } from '../components/Table';

const table = (
  <Table>
    <TableBody>
      <TableRow>
        <TableCell>Amara</TableCell>
      </TableRow>
    </TableBody>
  </Table>
);

describe('useScrollFocus', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('gives a scrolling region its tab stop before the observer first reports', () => {
    vi.stubGlobal(
      'ResizeObserver',
      class {
        observe() {}
        disconnect() {}
      },
    );
    vi.spyOn(HTMLElement.prototype, 'scrollHeight', 'get').mockReturnValue(400);
    vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(200);
    render(table);
    expect(screen.getByRole('table').parentElement).toHaveAttribute('tabindex', '0');
  });

  it('adds no tab stop when everything fits', () => {
    render(table);
    expect(screen.getByRole('table').parentElement).not.toHaveAttribute('tabindex');
  });
});
