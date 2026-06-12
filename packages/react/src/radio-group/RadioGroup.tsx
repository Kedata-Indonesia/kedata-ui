import { useRadioGroup } from './useRadioGroup';
import { Radio } from '../radio';
import type { RadioGroupProps } from './index.types';

export function RadioGroup(props: RadioGroupProps) {
  const api = useRadioGroup(props);

  return (
    <div {...api.getRootProps()}>
      {api.options?.map((option) => (
        <Radio
          key={option.value}
          value={option.value}
          name={api.name}
          checked={api.value === option.value}
          onChange={() => api.selectValue(option.value)}
          colorPalette={api.colorPalette}
          disabled={option.disabled}
        >
          {option.label}
        </Radio>
      ))}
    </div>
  );
}
