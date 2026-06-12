import type { ChatBubbleClassNames, ChatBubbleVariant, ColorPalette } from '@kedataindo/slots';
import type { ReactNode } from 'react';

export type ChatBubbleProps = {
  children?: ReactNode;
  variant?: ChatBubbleVariant;
  colorPalette?: ColorPalette;
  time?: ReactNode;
  footer?: ReactNode;
  className?: string;
  classNames?: ChatBubbleClassNames;
  'data-testid'?: string;
};
