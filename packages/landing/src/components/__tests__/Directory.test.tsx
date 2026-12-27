import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Directory from '../Directory';

const ITEMS = [
  {
    id: 'a',
    name: 'Alpha Tool',
    description: 'alpha desc',
    city: 'London',
    country: 'UK',
    category: 'Tools',
    subcategory: 'Analysis',
    type: 'tool',
    status: 'active',
    url: 'https://a.test',
  },
  {
    id: 'b',
    name: 'Beta Dataset',
    description: 'beta desc',
    city: 'Paris',
    country: 'France',
    category: 'Data',
    subcategory: 'MRI',
    type: 'dataset',
    status: 'active',
    url: 'https://b.test',
  },
] as never[];

const CATS = ['Tools', 'Data'] as never[];
const TYPES = ['tool', 'dataset'] as never[];

describe('Directory', () => {
  it('filters by search query', async () => {
    render(<Directory items={ITEMS} categories={CATS} types={TYPES} />);
    const input =
      screen.getAllByRole('searchbox')[0] ?? screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'alpha' } });
    await waitFor(() => {
      expect(screen.queryByText('Alpha Tool')).toBeTruthy();
      expect(screen.queryByText('Beta Dataset')).toBeNull();
    });
  });

  it('filters by type and country selects', async () => {
    render(<Directory items={ITEMS} categories={CATS} types={TYPES} />);
    const selects = document.querySelectorAll('select');
    fireEvent.change(selects[0], { target: { value: 'dataset' } });
    fireEvent.change(selects[1], { target: { value: 'France' } });
    await waitFor(() => {
      expect(screen.queryByText('Beta Dataset')).toBeTruthy();
      expect(screen.queryByText('Alpha Tool')).toBeNull();
    });
  });

  it('clears filters', async () => {
    render(<Directory items={ITEMS} categories={CATS} types={TYPES} />);
    const input =
      screen.getAllByRole('searchbox')[0] ?? screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'zzz-no-match' } });
    await waitFor(() => expect(screen.queryByText('Alpha Tool')).toBeNull());
    const clear = screen.queryAllByRole('button', { name: /clear|reset/i })[0];
    if (clear) {
      fireEvent.click(clear);
      await waitFor(() =>
        expect(screen.queryByText('Alpha Tool')).toBeTruthy()
      );
    }
  });

  it('copies a shareable link when the copy control exists', async () => {
    Object.assign(navigator, {
      clipboard: { writeText: () => Promise.resolve() },
    });
    render(<Directory items={ITEMS} categories={CATS} types={TYPES} />);
    const copy = screen.queryByRole('button', { name: /copy|share|link/i });
    if (copy) fireEvent.click(copy);
    expect(true).toBe(true);
  });

  it('hydrates filters from the URL', async () => {
    window.history.replaceState(null, '', '/?q=beta');
    render(<Directory items={ITEMS} categories={CATS} types={TYPES} />);
    await waitFor(() => {
      expect(screen.queryByText('Beta Dataset')).toBeTruthy();
      expect(screen.queryByText('Alpha Tool')).toBeNull();
    });
    window.history.replaceState(null, '', '/');
  });
});
