import { usePopover } from './usePopover';
import type { PopoverProps } from './index.types';

export function Popover(props: PopoverProps) {
  const api = usePopover(props);

  return (
    <div {...api.getWrapperProps()}>
      <div {...api.getTriggerProps()}>{api.trigger}</div>
      {api.open && <div {...api.getContentProps()}>{api.children}</div>}
    </div>
  );
}
