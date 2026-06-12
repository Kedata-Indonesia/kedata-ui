import { useDialog } from './useDialog';
import { DialogProvider } from './dialog-context';
import type { DialogProps } from './index.types';

export function Dialog(props: DialogProps) {
  const api = useDialog(props);

  if (!api.open) return null;

  return (
    <DialogProvider value={api.contextValue}>
      {api.children}
    </DialogProvider>
  );
}
