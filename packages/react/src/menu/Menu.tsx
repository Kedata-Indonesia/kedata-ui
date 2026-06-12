import { createElement } from 'react';
import { useMenu } from './useMenu';
import type { MenuProps } from './index.types';

export function Menu(props: MenuProps) {
  const api = useMenu(props);

  return (
    <div {...api.getWrapperProps()}>
      <div {...api.getTriggerProps()}>{api.trigger}</div>
      {api.open && (
        <div {...api.getContentProps()}>
          {api.items?.map((item, index) => (
            <button
              key={item.id ?? index}
              {...api.getItemProps(item)}
              disabled={item.disabled}
            >
              {item.startIcon &&
                createElement(item.startIcon, api.getItemStartIconProps())}
              <span {...api.getItemLabelProps()}>{item.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
