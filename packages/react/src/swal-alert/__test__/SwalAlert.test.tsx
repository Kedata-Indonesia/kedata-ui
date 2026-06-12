import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SwalAlert } from '../SwalAlert';
import Swal from 'sweetalert2';

vi.mock('sweetalert2', () => ({
  default: {
    fire: vi.fn().mockResolvedValue({}),
  },
}));

describe('SwalAlert', () => {
  it('opens alert on trigger click', () => {
    const fireSpy = vi.spyOn(Swal, 'fire');
    render(
      <SwalAlert title="Alert" text="Hello" trigger={(open) => <button onClick={open}>Open</button>} />,
    );
    fireEvent.click(screen.getByRole('button'));
    expect(fireSpy).toHaveBeenCalled();
  });
});
