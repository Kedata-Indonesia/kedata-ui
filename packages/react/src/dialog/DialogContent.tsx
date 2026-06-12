import { createPortal } from 'react-dom';
import { useDialogContent } from './useDialogContent';
import { useDialogContext } from './dialog-context';
import type { DialogContentProps } from './index.types';

export function DialogContent(props: DialogContentProps) {
  const api = useDialogContent(props);
  const { onClose } = useDialogContext();

  if (typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
      data-dialog-overlay
    >
      <div {...api.getRootProps()} onClick={(e) => e.stopPropagation()}>
        {api.children}
      </div>
    </div>,
    document.body,
  );
}
