import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Switch } from '../Switch';

describe('Switch', () => {
  it('renders switch', () => {
    render(<Switch>Enable</Switch>);
    expect(screen.getByRole('switch')).toBeInTheDocument();
    expect(screen.getByText('Enable')).toBeInTheDocument();
  });

  it('calls onChange when toggled', () => {
    const handleChange = vi.fn();
    render(<Switch onChange={handleChange}>Enable</Switch>);
    fireEvent.click(screen.getByRole('switch'));
    expect(handleChange).toHaveBeenCalledWith(true, expect.any(Object));
  });
});
