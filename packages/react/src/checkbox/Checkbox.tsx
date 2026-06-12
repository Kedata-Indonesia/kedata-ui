import { createElement } from 'react';
import { useCheckbox } from './useCheckbox';
import type { CheckboxProps } from './index.types';

export function Checkbox(props: CheckboxProps) {
  const api = useCheckbox(props);

  return (
    <label {...api.getRootProps()}>
      <span {...api.getControlProps()}>
        <input {...api.getHiddenInputProps()} />
        <span {...api.getIndicatorProps()}>
          {api.checked && createElement(api.CheckIcon, { className: 'size-3' })}
        </span>
      </span>
      {api.children && <span {...api.getLabelProps()}>{api.children}</span>}
    </label>
  );
}
