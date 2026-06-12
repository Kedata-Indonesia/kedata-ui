import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { HelperText } from '../HelperText';

describe('HelperText', () => {
  it('renders children', () => {
    render(<HelperText>This is helper text</HelperText>);
    expect(screen.getByText('This is helper text')).toBeInTheDocument();
  });
});
