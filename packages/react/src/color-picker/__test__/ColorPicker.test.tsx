import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ColorPicker } from '../ColorPicker';

describe('ColorPicker', () => {
  it('renders color swatches', () => {
    render(<ColorPicker />);
    expect(screen.getAllByRole('button')).toHaveLength(16);
  });

  it('calls onChange when swatch clicked', () => {
    const handleChange = vi.fn();
    render(<ColorPicker onChange={handleChange} />);
    fireEvent.click(screen.getAllByRole('button')[0]);
    expect(handleChange).toHaveBeenCalled();
  });
});
