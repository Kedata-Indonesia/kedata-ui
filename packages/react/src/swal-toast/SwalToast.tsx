import { useSwalToast } from './useSwalToast';
import type { SwalToastProps } from './index.types';

export function SwalToast(props: SwalToastProps) {
  const { open } = useSwalToast(props);

  if (!props.trigger) return null;

  return <>{props.trigger(open)}</>;
}
