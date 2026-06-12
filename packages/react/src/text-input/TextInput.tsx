import { createElement, forwardRef } from 'react';
import { useTextInput } from './useTextInput';
import type { TextInputProps } from './index.types';

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  function TextInput(props, ref) {
    const api = useTextInput(props);

    return (
      <div {...api.getRootProps()}>
        {api.startAddon && <div {...api.getStartAddonProps()}>{api.startAddon}</div>}

        <div {...api.getInputWrapperProps()}>
          {api.startIcon && createElement(api.startIcon, api.getStartIconProps())}
          <input {...api.getInputProps()} ref={ref} />
          {api.endIcon && createElement(api.endIcon, api.getEndIconProps())}
        </div>

        {api.endAddon && <div {...api.getEndAddonProps()}>{api.endAddon}</div>}
      </div>
    );
  },
);
