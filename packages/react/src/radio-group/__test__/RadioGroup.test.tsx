import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { RadioGroup } from '../RadioGroup';

const options = [
  { value: 'a', label: 'A' },
  { value: 'b', label: 'B' },
];

describe('RadioGroup', () => {
  it('renders radios', () => {
    render(<RadioGroup options={options} name="group" />);
    expect(screen.getAllByRole('radio')).toHaveLength(2);
  });

  it('calls onChange with selected value', () => {
    const handleChange = vi.fn();
    render(<RadioGroup options={options} name="group" onChange={handleChange} />);
    fireEvent.click(screen.getAllByRole('radio')[1]);
    expect(handleChange).toHaveBeenCalledWith('b');
  });
});
