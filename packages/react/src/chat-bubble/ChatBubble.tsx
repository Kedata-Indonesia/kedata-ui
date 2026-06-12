import { useChatBubble } from './useChatBubble';
import type { ChatBubbleProps } from './index.types';

export function ChatBubble(props: ChatBubbleProps) {
  const api = useChatBubble(props);

  return (
    <div {...api.getRootProps()}>
      <div {...api.getBubbleProps()}>{api.children}</div>
      {api.time && <div {...api.getTimeProps()}>{api.time}</div>}
      {api.footer && <div {...api.getFooterProps()}>{api.footer}</div>}
    </div>
  );
}
