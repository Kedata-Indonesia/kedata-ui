import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CheckboxGroup } from '../CheckboxGroup';

const options = [
  { value: 'a', label: 'A' },
  { value: 'b', label: 'B' },
];

describe('CheckboxGroup', () => {
  it('renders checkboxes', () => {
    render(<CheckboxGroup options={options} />);
    expect(screen.getAllByRole('checkbox')).toHaveLength(2);
  });

  it('calls onChange with selected values', () => {
    const handleChange = vi.fn();
    render(<CheckboxGroup options={options} onChange={handleChange} />);
    fireEvent.click(screen.getAllByRole('checkbox')[0]);
    expect(handleChange).toHaveBeenCalledWith(['a']);
  });
});
