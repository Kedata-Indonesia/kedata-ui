import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ErrorList } from '../ErrorList';

describe('ErrorList', () => {
  it('renders list of errors', () => {
    render(<ErrorList errors={['Error 1', 'Error 2']} />);
    expect(screen.getByText('Error 1')).toBeInTheDocument();
    expect(screen.getByText('Error 2')).toBeInTheDocument();
  });
});
