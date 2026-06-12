import type { PasswordInputClassNames } from '@kedataindo/slots';
import type { ChangeEvent, ComponentType, FocusEvent, SVGProps } from 'react';

export type PasswordInputProps = {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string, event: ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (event: FocusEvent<HTMLInputElement>) => void;
  placeholder?: string;
  disabled?: boolean;
  invalid?: boolean;
  name?: string;
  visibleIcon?: ComponentType<SVGProps<SVGSVGElement>>;
  hiddenIcon?: ComponentType<SVGProps<SVGSVGElement>>;
  className?: string;
  classNames?: PasswordInputClassNames;
  'data-testid'?: string;
};
