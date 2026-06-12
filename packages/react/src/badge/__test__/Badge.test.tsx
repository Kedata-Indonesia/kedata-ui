import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Badge } from '../Badge';

describe('Badge', () => {
  it('renders children', () => {
    render(<Badge>New</Badge>);
    expect(screen.getByText('New')).toBeInTheDocument();
  });

  it('applies color palette data attribute', () => {
    const { container } = render(<Badge colorPalette="danger">Danger</Badge>);
    expect(container.firstChild).toHaveAttribute('data-color-palette', 'danger');
  });
});
