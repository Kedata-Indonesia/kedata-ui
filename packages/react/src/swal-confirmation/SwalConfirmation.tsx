import { useCallback } from 'react';
import { useSwalConfirmation } from './useSwalConfirmation';
import type { SwalConfirmationProps } from './index.types';

export function SwalConfirmation(props: SwalConfirmationProps) {
  const { open } = useSwalConfirmation(props);

  const handleOpen = useCallback(async () => {
    const confirmed = await open();
    if (confirmed) {
      props.onConfirm?.();
    } else {
      props.onCancel?.();
    }
    return confirmed;
  }, [open, props.onConfirm, props.onCancel]);

  if (!props.trigger) return null;

  return <>{props.trigger(handleOpen)}</>;
}
