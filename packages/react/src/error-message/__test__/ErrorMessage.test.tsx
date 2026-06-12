import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ErrorMessage } from '../ErrorMessage';

describe('ErrorMessage', () => {
  it('renders children', () => {
    render(<ErrorMessage>This is an error</ErrorMessage>);
    expect(screen.getByText('This is an error')).toBeInTheDocument();
  });
});
