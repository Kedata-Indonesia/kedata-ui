import { forwardRef } from 'react';
import { useTextareaInput } from './useTextareaInput';
import type { TextareaInputProps } from './index.types';

export const TextareaInput = forwardRef<
  HTMLTextAreaElement,
  TextareaInputProps
>(function TextareaInput(props, ref) {
  const api = useTextareaInput(props);

  return (
    <div {...api.getRootProps()}>
      <textarea {...api.getInputProps()} ref={ref} />
    </div>
  );
});
