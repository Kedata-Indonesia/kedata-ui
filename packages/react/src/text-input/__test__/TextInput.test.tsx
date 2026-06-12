import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { TextInput } from '../TextInput';

describe('TextInput', () => {
  it('renders input', () => {
    render(<TextInput placeholder="Enter text" />);
    expect(screen.getByPlaceholderText('Enter text')).toBeInTheDocument();
  });

  it('calls onChange when typing', () => {
    const handleChange = vi.fn();
    render(<TextInput onChange={handleChange} />);
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'hello' } });
    expect(handleChange).toHaveBeenCalledWith('hello', expect.any(Object));
  });

  it('shows invalid state', () => {
    const { container } = render(<TextInput invalid />);
    expect(container.firstChild).toHaveAttribute('data-invalid', 'true');
  });
});
