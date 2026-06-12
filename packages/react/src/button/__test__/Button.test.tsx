import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from '../Button';
import { KiCheckSolid } from '@kedataindo/react-icons';

describe('Button', () => {
  it('renders children', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByRole('button', { name: /click me/i })).toBeInTheDocument();
  });

  it('applies variant and size data attributes', () => {
    const { container } = render(
      <Button variant="outline" size="large">Test</Button>,
    );
    expect(container.firstChild).toHaveAttribute('data-variant', 'outline');
    expect(container.firstChild).toHaveAttribute('data-size', 'large');
  });

  it('is disabled when disabled prop is true', () => {
    render(<Button disabled>Disabled</Button>);
    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('is disabled and aria-busy when loading', () => {
    render(<Button loading>Loading</Button>);
    expect(screen.getByRole('button')).toBeDisabled();
    expect(screen.getByRole('button')).toHaveAttribute('aria-busy', 'true');
  });

  it('calls onClick when clicked', () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Click</Button>);
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('renders start icon', () => {
    render(
      <Button startIcon={KiCheckSolid}>With Icon</Button>,
    );
    expect(document.querySelector('svg')).toBeInTheDocument();
  });
});
