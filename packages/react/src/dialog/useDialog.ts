import { useCallback, useMemo } from 'react';
import type { DialogProps } from './index.types';

export function useDialog(props: DialogProps) {
  const handleClose = useCallback(() => {
    props.onOpenChange?.(false);
  }, [props.onOpenChange]);

  const contextValue = useMemo(
    () => ({ onClose: handleClose }),
    [handleClose],
  );

  return {
    open: props.open,
    children: props.children,
    contextValue,
  };
}
