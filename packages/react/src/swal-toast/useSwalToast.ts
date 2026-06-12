import { useCallback } from 'react';
import Swal from 'sweetalert2';
import type { SwalToastOptions } from './index.types';

export function useSwalToast(options: SwalToastOptions = {}) {
  const open = useCallback(() => {
    return Swal.fire({
      title: options.title,
      toast: true,
      position: options.position ?? 'top-end',
      showConfirmButton: false,
      timer: options.timer ?? 3000,
      timerProgressBar: true,
      customClass: {
        popup: options.className,
      },
    });
  }, [options]);

  return { open };
}
