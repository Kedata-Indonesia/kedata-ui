import { useBadge } from './useBadge';
import type { BadgeProps } from './index.types';

export function Badge(props: BadgeProps) {
  const api = useBadge(props);
  return <span {...api.getRootProps()}>{api.children}</span>;
}
