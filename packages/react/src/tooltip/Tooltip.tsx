import { useTooltip } from './useTooltip';
import type { TooltipProps } from './index.types';

export function Tooltip(props: TooltipProps) {
  const api = useTooltip(props);

  return (
    <div className="relative inline-block">
      <div {...api.getTriggerProps()}>{api.trigger}</div>
      {api.open && <div {...api.getContentProps()}>{api.content}</div>}
    </div>
  );
}
