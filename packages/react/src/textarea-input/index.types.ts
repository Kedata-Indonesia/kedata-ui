import type { TextareaInputClassNames } from '@kedataindo/slots';
import type {
  ChangeEvent,
  FocusEvent,
} from 'react';

export type TextareaInputProps = {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string, event: ChangeEvent<HTMLTextAreaElement>) => void;
  onBlur?: (event: FocusEvent<HTMLTextAreaElement>) => void;
  onFocus?: (event: FocusEvent<HTMLTextAreaElement>) => void;
  placeholder?: string;
  disabled?: boolean;
  readOnly?: boolean;
  invalid?: boolean;
  name?: string;
  rows?: number;
  className?: string;
  classNames?: TextareaInputClassNames;
  'data-testid'?: string;
};
