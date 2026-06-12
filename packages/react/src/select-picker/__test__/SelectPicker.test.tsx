import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SelectPicker } from '../SelectPicker';

const options = [
  { value: 'a', label: 'Option A' },
  { value: 'b', label: 'Option B' },
];

describe('SelectPicker', () => {
  it('renders multi-select', () => {
    render(<SelectPicker options={options} />);
    expect(screen.getByRole('listbox')).toBeInTheDocument();
  });

  it('calls onChange with selected values', () => {
    const handleChange = vi.fn();
    render(<SelectPicker options={options} onChange={handleChange} />);
    const select = screen.getByRole('listbox') as HTMLSelectElement;
    select.options[0].selected = true;
    select.options[1].selected = true;
    fireEvent.change(select);
    expect(handleChange).toHaveBeenCalledWith(['a', 'b'], expect.any(Object));
  });
});
