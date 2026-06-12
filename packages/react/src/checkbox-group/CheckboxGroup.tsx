import { useCheckboxGroup } from './useCheckboxGroup';
import { Checkbox } from '../checkbox';
import type { CheckboxGroupProps } from './index.types';

export function CheckboxGroup(props: CheckboxGroupProps) {
  const api = useCheckboxGroup(props);

  return (
    <div {...api.getRootProps()}>
      {api.options?.map((option) => (
        <div key={option.value} {...api.getItemProps()}>
          <Checkbox
            value={option.value}
            name={api.name}
            checked={api.value.includes(option.value)}
            onChange={() => api.toggleValue(option.value)}
            colorPalette={api.colorPalette}
            disabled={option.disabled}
          >
            {option.label}
          </Checkbox>
        </div>
      ))}
    </div>
  );
}
