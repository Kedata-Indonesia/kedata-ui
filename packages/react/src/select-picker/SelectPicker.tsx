import { useSelectPicker } from './useSelectPicker';
import type { SelectPickerProps } from './index.types';
import { KiCheveronDownOutline } from '@kedataindo/react-icons';

export function SelectPicker(props: SelectPickerProps) {
  const api = useSelectPicker(props);

  return (
    <div {...api.getRootProps()}>
      <select {...api.getSelectProps()}>
        {api.options?.map((option) => (
          <option key={option.value} {...api.getItemProps(option.value)} disabled={option.disabled}>
            {option.label}
          </option>
        ))}
      </select>
      <KiCheveronDownOutline {...api.getIconProps()} />
    </div>
  );
}
