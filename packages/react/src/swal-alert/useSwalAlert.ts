import { useCallback } from 'react';
import Swal from 'sweetalert2';
import type { SwalAlertOptions } from './index.types';

export function useSwalAlert(options: SwalAlertOptions = {}) {
  const open = useCallback(() => {
    return Swal.fire({
      title: options.title,
      text: options.text,
      confirmButtonText: options.confirmButtonText ?? 'OK',
      customClass: {
        popup: options.className,
      },
    });
  }, [options]);

  return { open };
}
