import { useCallback } from 'react';
import Swal from 'sweetalert2';
import type { SwalConfirmationOptions } from './index.types';

export function useSwalConfirmation(options: SwalConfirmationOptions = {}) {
  const open = useCallback(async () => {
    const result = await Swal.fire({
      title: options.title,
      text: options.text,
      showCancelButton: true,
      confirmButtonText: options.confirmButtonText ?? 'Yes',
      cancelButtonText: options.cancelButtonText ?? 'Cancel',
      customClass: {
        popup: options.className,
      },
    });
    return result.isConfirmed;
  }, [options]);

  return { open };
}
