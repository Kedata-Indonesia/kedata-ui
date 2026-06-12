import { createElement, forwardRef } from 'react';
import { usePasswordInput } from './usePasswordInput';
import type { PasswordInputProps } from './index.types';

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  function PasswordInput(props, ref) {
    const api = usePasswordInput(props);

    return (
      <div {...api.getRootProps()}>
        <input {...api.getInputProps()} ref={ref} />
        <button
          type="button"
          className={api.getToggleProps().className}
          onClick={api.getToggleProps().onClick}
          aria-label={api.getToggleProps()['aria-label']}
          aria-pressed={api.getToggleProps()['aria-pressed']}
        >
          {createElement(api.visible ? api.HiddenIcon : api.VisibleIcon, {
            className: 'size-4',
            'aria-hidden': true,
          })}
        </button>
      </div>
    );
  },
);
