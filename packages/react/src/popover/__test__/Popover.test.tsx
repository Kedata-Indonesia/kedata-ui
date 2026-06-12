import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Popover } from '../Popover';
import { Button } from '../../button';

describe('Popover', () => {
  it('opens on trigger click', () => {
    render(
      <Popover trigger={<Button>Open</Button>}>
        Popover content
      </Popover>,
    );
    fireEvent.click(screen.getByRole('button', { name: /open/i }));
    expect(screen.getByText('Popover content')).toBeInTheDocument();
  });
});
