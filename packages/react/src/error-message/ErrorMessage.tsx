import { useErrorMessage } from './useErrorMessage';
import type { ErrorMessageProps } from './index.types';

export function ErrorMessage(props: ErrorMessageProps) {
  const api = useErrorMessage(props);
  return <span {...api.getRootProps()}>{api.children}</span>;
}
