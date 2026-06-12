import { useLabel } from './useLabel';
import type { LabelProps } from './index.types';

export function Label(props: LabelProps) {
  const api = useLabel(props);
  return <label {...api.getRootProps()}>{api.children}</label>;
}
