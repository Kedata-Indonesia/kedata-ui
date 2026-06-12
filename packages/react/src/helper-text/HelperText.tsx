import { useHelperText } from './useHelperText';
import type { HelperTextProps } from './index.types';

export function HelperText(props: HelperTextProps) {
  const api = useHelperText(props);
  return <span {...api.getRootProps()}>{api.children}</span>;
}
