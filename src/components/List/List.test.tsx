import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { List, ListItem } from './List';

describe('List', () => {
  it('renders unordered list by default', () => {
    render(
      <List>
        <ListItem title="One" />
      </List>,
    );
    expect(screen.getByRole('list')).toBeInTheDocument();
    expect(screen.getByText('One')).toBeInTheDocument();
  });

  it('renders ordered list when ordered is true', () => {
    render(
      <List ordered>
        <ListItem title="Step" />
      </List>,
    );
    const list = screen.getByRole('list');
    expect(list.tagName).toBe('OL');
  });

  it('forwards ref', () => {
    const ref = createRef<HTMLUListElement>();
    render(
      <List ref={ref}>
        <ListItem title="Item" />
      </List>,
    );
    expect(ref.current).toBeInstanceOf(HTMLUListElement);
  });
});

describe('ListItem', () => {
  it('renders title and description', () => {
    render(
      <List>
        <ListItem title="Title" description="Desc" />
      </List>,
    );
    expect(screen.getByText('Title')).toBeInTheDocument();
    expect(screen.getByText('Desc')).toBeInTheDocument();
  });

  it('handles click when interactive', () => {
    const onClick = vi.fn();
    render(
      <List>
        <ListItem title="Click me" onClick={onClick} />
      </List>,
    );
    fireEvent.click(screen.getByText('Click me'));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('marks selected state', () => {
    render(
      <List>
        <ListItem title="Selected" selected onClick={() => {}} />
      </List>,
    );
    expect(screen.getByRole('button')).toHaveAttribute('aria-current', 'true');
  });
});
