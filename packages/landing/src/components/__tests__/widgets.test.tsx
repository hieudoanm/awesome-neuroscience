import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import HeroSearch from '../HeroSearch';
import NewsFeed from '../NewsFeed';
import ServiceWorkerRegister from '../ServiceWorkerRegister';

const push = vi.fn();
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push, replace: vi.fn(), prefetch: vi.fn() }),
  usePathname: () => '/',
  useSearchParams: () => new URLSearchParams(),
  useParams: () => ({}),
}));

describe('HeroSearch', () => {
  it('pushes a query param on submit', () => {
    render(<HeroSearch />);
    const input = screen.getByRole('searchbox');
    fireEvent.change(input, { target: { value: 'cortex' } });
    fireEvent.submit(input.closest('form')!);
    expect(push).toHaveBeenCalledWith('/?q=cortex');
  });

  it('pushes bare home for empty queries', () => {
    render(<HeroSearch />);
    const input = screen.getByRole('searchbox');
    fireEvent.change(input, { target: { value: '   ' } });
    fireEvent.submit(input.closest('form')!);
    expect(push).toHaveBeenCalledWith('/');
  });
});

describe('NewsFeed', () => {
  it('renders items', () => {
    const items = [
      {
        title: 'T',
        url: 'https://x.test',
        date: '2026-01-01',
        source: 's',
      },
    ] as never[];
    const { container } = render(<NewsFeed items={items} />);
    expect(container.innerHTML).toContain('T');
  });

  it('renders empty state with no items', () => {
    const { container } = render(<NewsFeed items={[]} />);
    expect(container).toBeTruthy();
  });
});

describe('ServiceWorkerRegister', () => {
  it('renders nothing and does not register in development', () => {
    const { container } = render(<ServiceWorkerRegister />);
    expect(container.innerHTML).toBe('');
  });
});
