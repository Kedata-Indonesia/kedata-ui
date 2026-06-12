import { useColorPicker } from './useColorPicker';
import type { ColorPickerProps } from './index.types';

export function ColorPicker(props: ColorPickerProps) {
  const api = useColorPicker(props);

  return (
    <div {...api.getRootProps()}>
      <div {...api.getSwatchGroupProps()}>
        {api.colors.map((color) => (
          <button
            key={color}
            type="button"
            {...api.getSwatchTriggerProps(color)}
          />
        ))}
      </div>
    </div>
  );
}
