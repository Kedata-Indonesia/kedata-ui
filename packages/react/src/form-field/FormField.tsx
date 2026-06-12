import { useFormField } from './useFormField';
import type { FormFieldProps } from './index.types';

export function FormField(props: FormFieldProps) {
  const api = useFormField(props);
  return <div {...api.getRootProps()}>{api.children}</div>;
}
