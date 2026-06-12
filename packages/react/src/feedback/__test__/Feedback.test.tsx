import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Feedback } from '../Feedback';
import { KiInfoCircleSolid } from '@kedataindo/react-icons';

describe('Feedback', () => {
  it('renders feedback message', () => {
    render(<Feedback icon={KiInfoCircleSolid}>Info message</Feedback>);
    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByText('Info message')).toBeInTheDocument();
    expect(document.querySelector('svg')).toBeInTheDocument();
  });
});
