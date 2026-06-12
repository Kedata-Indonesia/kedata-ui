import { createElement } from 'react';
import { useDialogHeader } from './useDialogHeader';
import type { DialogHeaderProps } from './index.types';

export function DialogHeader(props: DialogHeaderProps) {
  const api = useDialogHeader(props);

  return (
    <div {...api.getRootProps()}>
      <div {...api.getTitleProps()}>{api.children}</div>
      {api.showCloseButton && (
        <button
          type="button"
          onClick={api.onClose}
          aria-label="Close dialog"
          className="ml-auto"
        >
          {createElement(api.CloseIcon, api.getCloseIconProps())}
        </button>
      )}
    </div>
  );
}
