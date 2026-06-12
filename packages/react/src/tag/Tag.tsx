import { createElement } from 'react';
import { useTag } from './useTag';
import type { TagProps } from './index.types';
import { KiCloseOutline } from '@kedataindo/react-icons';

export function Tag(props: TagProps) {
  const api = useTag(props);
  const CloseIcon = api.closeIcon ?? KiCloseOutline;

  return (
    <span {...api.getRootProps()}>
      {api.children}
      {api.closable && (
        <button
          type="button"
          className="ml-1 inline-flex items-center"
          onClick={api.onClose}
          aria-label="Remove tag"
        >
          {createElement(CloseIcon, api.getCloseIconProps())}
        </button>
      )}
    </span>
  );
}
