import { useMemo } from 'react';
import { formFieldSlots } from '@kedataindo/slots';
import { tw } from '../tw-merge';
import type { FormFieldProps } from './index.types';

export function useFormField(props: FormFieldProps) {
  const slots = useMemo(() => formFieldSlots({ withParts: true }), []);

  const getRootProps = () => ({
    className: tw(slots.root(), props.classNames?.root, props.className),
    'data-invalid': props.invalid,
    'data-disabled': props.disabled,
    'data-required': props.required,
    'data-testid': props['data-testid'],
  });

  return {
    children: props.children,
    getRootProps,
  };
}
