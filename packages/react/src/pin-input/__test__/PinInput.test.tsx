import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PinInput } from '../PinInput';

describe('PinInput', () => {
  it('renders correct number of inputs', () => {
    render(<PinInput length={4} />);
    expect(screen.getAllByRole('textbox')).toHaveLength(4);
  });

  it('calls onChange when typing', () => {
    const handleChange = vi.fn();
    render(<PinInput length={4} onChange={handleChange} />);
    fireEvent.change(screen.getAllByRole('textbox')[0], { target: { value: '1' } });
    expect(handleChange).toHaveBeenCalledWith('1');
  });
});
