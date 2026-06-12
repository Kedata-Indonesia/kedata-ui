import { createElement } from 'react';
import { useIconButton } from './useIconButton';
import type { IconButtonProps } from './index.types';

export function IconButton(props: IconButtonProps) {
  const api = useIconButton(props);

  return (
    <button {...api.getRootProps()}>
      {createElement(api.icon, api.getIconProps())}
    </button>
  );
}
