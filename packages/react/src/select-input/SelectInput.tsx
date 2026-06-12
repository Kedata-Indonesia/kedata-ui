import { useSelectInput } from './useSelectInput';
import type { SelectInputProps } from './index.types';
import { KiCheveronDownOutline } from '@kedataindo/react-icons';

export function SelectInput(props: SelectInputProps) {
  const api = useSelectInput(props);

  return (
    <div {...api.getRootProps()}>
      <div {...api.getInputWrapperProps()}>
        <select {...api.getSelectProps()}>
          {api.placeholder && (
            <option value="" disabled>
              {api.placeholder}
            </option>
          )}
          {api.options?.map((option) => (
            <option key={option.value} value={option.value} disabled={option.disabled}>
              {option.label}
            </option>
          ))}
        </select>
        <KiCheveronDownOutline {...api.getIndicatorProps()} />
      </div>
    </div>
  );
}
