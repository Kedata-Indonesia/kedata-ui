import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SwalToast } from '../SwalToast';
import Swal from 'sweetalert2';

vi.mock('sweetalert2', () => ({
  default: {
    fire: vi.fn().mockResolvedValue({}),
  },
}));

describe('SwalToast', () => {
  it('opens toast on trigger click', () => {
    const fireSpy = vi.spyOn(Swal, 'fire');
    render(
      <SwalToast title="Toast!" trigger={(open) => <button onClick={open}>Open</button>} />,
    );
    fireEvent.click(screen.getByRole('button'));
    expect(fireSpy).toHaveBeenCalled();
  });
});
