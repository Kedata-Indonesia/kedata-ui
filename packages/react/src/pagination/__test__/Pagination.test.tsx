import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Pagination } from '../Pagination';

describe('Pagination', () => {
  it('renders page numbers', () => {
    render(<Pagination page={1} totalPages={3} />);
    expect(screen.getByText('1')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
  });

  it('calls onPageChange when page clicked', () => {
    const handleChange = vi.fn();
    render(<Pagination page={1} totalPages={3} onPageChange={handleChange} />);
    fireEvent.click(screen.getByText('2'));
    expect(handleChange).toHaveBeenCalledWith(2);
  });
});
