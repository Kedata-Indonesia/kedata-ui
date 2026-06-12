import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { SwalConfirmation } from '../SwalConfirmation';

vi.mock('sweetalert2', () => ({
  default: {
    fire: vi.fn().mockResolvedValue({ isConfirmed: true }),
  },
}));

describe('SwalConfirmation', () => {
  it('calls onConfirm when confirmed', async () => {
    const handleConfirm = vi.fn();
    render(
      <SwalConfirmation
        title="Confirm?"
        onConfirm={handleConfirm}
        trigger={(open) => <button onClick={open}>Open</button>}
      />,
    );
    fireEvent.click(screen.getByRole('button'));
    await waitFor(() => expect(handleConfirm).toHaveBeenCalled());
  });
});
