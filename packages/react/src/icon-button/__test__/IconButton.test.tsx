import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { IconButton } from '../IconButton';
import { KiCheckSolid } from '@kedataindo/react-icons';

describe('IconButton', () => {
  it('renders icon button', () => {
    render(<IconButton icon={KiCheckSolid} aria-label="Check" />);
    expect(screen.getByRole('button')).toBeInTheDocument();
    expect(document.querySelector('svg')).toBeInTheDocument();
  });

  it('is disabled when disabled', () => {
    render(<IconButton icon={KiCheckSolid} aria-label="Check" disabled />);
    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('calls onClick', () => {
    const handleClick = vi.fn();
    render(
      <IconButton icon={KiCheckSolid} aria-label="Check" onClick={handleClick} />,
    );
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
