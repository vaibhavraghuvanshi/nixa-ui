import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { InfiniteScroll } from './InfiniteScroll';

type ObserverEntry = {
  isIntersecting: boolean;
  target: Element;
};

class MockIntersectionObserver {
  static instances: MockIntersectionObserver[] = [];
  private callback: (entries: ObserverEntry[]) => void;

  constructor(callback: (entries: ObserverEntry[]) => void) {
    this.callback = callback;
    MockIntersectionObserver.instances.push(this);
  }

  observe = vi.fn();
  disconnect = vi.fn();
  unobserve = vi.fn();

  trigger(isIntersecting: boolean) {
    this.callback([{ isIntersecting, target: document.createElement('div') }]);
  }
}

describe('InfiniteScroll', () => {
  beforeEach(() => {
    MockIntersectionObserver.instances = [];
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('renders children', () => {
    render(
      <InfiniteScroll onLoadMore={vi.fn()} hasMore>
        <div>Content</div>
      </InfiniteScroll>,
    );

    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('calls onLoadMore when sentinel intersects', () => {
    const onLoadMore = vi.fn();

    render(
      <InfiniteScroll onLoadMore={onLoadMore} hasMore>
        <div>Content</div>
      </InfiniteScroll>,
    );

    const observer = MockIntersectionObserver.instances[0];
    observer.trigger(true);

    expect(onLoadMore).toHaveBeenCalledTimes(1);
  });

  it('shows loading state', () => {
    render(
      <InfiniteScroll onLoadMore={vi.fn()} hasMore loading>
        <div>Content</div>
      </InfiniteScroll>,
    );

    expect(screen.getByText('Loading…')).toBeInTheDocument();
  });

  it('shows end message when hasMore is false', () => {
    render(
      <InfiniteScroll onLoadMore={vi.fn()} hasMore={false}>
        <div>Content</div>
      </InfiniteScroll>,
    );

    expect(screen.getByText('No more items')).toBeInTheDocument();
  });
});
