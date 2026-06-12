import type { AvatarClassNames } from '@kedataindo/slots';
import type { ReactNode } from 'react';

export type AvatarProps = {
  src?: string;
  alt?: string;
  fallback?: ReactNode;
  className?: string;
  classNames?: AvatarClassNames;
  'data-testid'?: string;
};
