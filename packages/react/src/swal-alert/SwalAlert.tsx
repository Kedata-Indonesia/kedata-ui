import { useSwalAlert } from './useSwalAlert';
import type { SwalAlertProps } from './index.types';

export function SwalAlert(props: SwalAlertProps) {
  const { open } = useSwalAlert(props);

  if (!props.trigger) return null;

  return <>{props.trigger(open)}</>;
}
