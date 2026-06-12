import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Menu } from '../Menu';
import { Button } from '../../button';

const items = [
  { id: '1', label: 'Item 1', onClick: vi.fn() },
  { id: '2', label: 'Item 2', onClick: vi.fn() },
];

describe('Menu', () => {
  it('opens on trigger click', () => {
    render(<Menu trigger={<Button>Open</Button>} items={items} />);
    fireEvent.click(screen.getByRole('button', { name: /open/i }));
    expect(screen.getByRole('menu')).toBeInTheDocument();
    expect(screen.getByText('Item 1')).toBeInTheDocument();
  });

  it('calls item onClick', () => {
    render(<Menu trigger={<Button>Open</Button>} items={items} />);
    fireEvent.click(screen.getByRole('button', { name: /open/i }));
    fireEvent.click(screen.getByText('Item 1'));
    expect(items[0].onClick).toHaveBeenCalled();
  });
});
