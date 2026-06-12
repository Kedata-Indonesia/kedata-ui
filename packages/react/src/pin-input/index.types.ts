import type { PinInputClassNames } from '@kedataindo/slots';

export type PinInputProps = {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onComplete?: (value: string) => void;
  length?: number;
  disabled?: boolean;
  invalid?: boolean;
  name?: string;
  className?: string;
  classNames?: PinInputClassNames;
  'data-testid'?: string;
};
