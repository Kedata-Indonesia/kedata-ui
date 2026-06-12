import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PasswordInput } from '../PasswordInput';

describe('PasswordInput', () => {
  it('renders password input', () => {
    render(<PasswordInput placeholder="Password" />);
    expect(screen.getByPlaceholderText('Password')).toHaveAttribute('type', 'password');
  });

  it('toggles visibility', () => {
    render(<PasswordInput />);
    const toggle = screen.getByRole('button', { name: /show password/i });
    fireEvent.click(toggle);
    expect(screen.getByRole('textbox')).toHaveAttribute('type', 'text');
  });

  it('calls onChange', () => {
    const handleChange = vi.fn();
    const { container } = render(<PasswordInput onChange={handleChange} />);
    const input = container.querySelector('input[type="password"]') as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'secret' } });
    expect(handleChange).toHaveBeenCalledWith('secret', expect.any(Object));
  });
});
