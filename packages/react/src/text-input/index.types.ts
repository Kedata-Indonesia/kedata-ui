import type { TextInputClassNames } from '@kedataindo/slots';
import type {
  ChangeEvent,
  ComponentType,
  FocusEvent,
  InputHTMLAttributes,
  ReactNode,
  SVGProps,
} from 'react';

export type TextInputProps = {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string, event: ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (event: FocusEvent<HTMLInputElement>) => void;
  onFocus?: (event: FocusEvent<HTMLInputElement>) => void;
  placeholder?: string;
  disabled?: boolean;
  readOnly?: boolean;
  invalid?: boolean;
  name?: string;
  type?: InputHTMLAttributes<HTMLInputElement>['type'];
  startIcon?: ComponentType<SVGProps<SVGSVGElement>>;
  endIcon?: ComponentType<SVGProps<SVGSVGElement>>;
  startAddon?: ReactNode;
  endAddon?: ReactNode;
  className?: string;
  classNames?: TextInputClassNames;
  'data-testid'?: string;
};
