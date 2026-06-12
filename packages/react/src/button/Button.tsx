import { createElement } from 'react';
import { useButton } from './useButton';
import type { ButtonProps } from './index.types';

export function Button(props: ButtonProps) {
  const api = useButton(props);

  return (
    <button {...api.getRootProps()}>
      {!api.loading && api.startIcon && createElement(api.startIcon, api.getStartIconProps())}
      {api.children}
      {api.endIcon && createElement(api.endIcon, api.getEndIconProps())}
    </button>
  );
}
