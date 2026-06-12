import { createElement } from 'react';
import { useFeedback } from './useFeedback';
import type { FeedbackProps } from './index.types';

export function Feedback(props: FeedbackProps) {
  const api = useFeedback(props);

  return (
    <div {...api.getRootProps()}>
      {api.icon && createElement(api.icon, api.getIconProps())}
      {api.title && <div {...api.getTitleProps()}>{api.title}</div>}
      <div {...api.getMessageProps()}>{api.children}</div>
    </div>
  );
}
