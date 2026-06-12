import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Tooltip } from '../Tooltip';
import { Button } from '../../button';

describe('Tooltip', () => {
  it('shows tooltip on hover', () => {
    render(
      <Tooltip trigger={<Button>Hover</Button>} content="Tooltip text" />,
    );
    fireEvent.mouseEnter(screen.getByRole('button'));
    expect(screen.getByRole('tooltip')).toBeInTheDocument();
    expect(screen.getByText('Tooltip text')).toBeInTheDocument();
  });
});
