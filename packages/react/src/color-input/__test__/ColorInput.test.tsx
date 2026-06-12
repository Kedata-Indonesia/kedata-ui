import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ColorInput } from '../ColorInput';

describe('ColorInput', () => {
  it('renders color input', () => {
    render(<ColorInput />);
    expect(screen.getByRole('textbox')).toBeInTheDocument();
    expect(document.querySelector('input[type="color"]')).toBeInTheDocument();
  });

  it('calls onChange', () => {
    const handleChange = vi.fn();
    render(<ColorInput onChange={handleChange} />);
    fireEvent.change(screen.getByRole('textbox'), { target: { value: '#ff0000' } });
    expect(handleChange).toHaveBeenCalledWith('#ff0000', expect.any(Object));
  });
});
