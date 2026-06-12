import type { FeedbackClassNames, ColorPalette } from '@kedataindo/slots';
import type { ComponentType, ReactNode, SVGProps } from 'react';

export type FeedbackProps = {
  children?: ReactNode;
  title?: ReactNode;
  colorPalette?: ColorPalette;
  icon?: ComponentType<SVGProps<SVGSVGElement>>;
  className?: string;
  classNames?: FeedbackClassNames;
  'data-testid'?: string;
};
