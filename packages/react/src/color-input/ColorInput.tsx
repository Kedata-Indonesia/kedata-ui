import { useColorInput } from './useColorInput';
import type { ColorInputProps } from './index.types';

export function ColorInput(props: ColorInputProps) {
  const api = useColorInput(props);

  return (
    <div {...api.getRootProps()}>
      <div {...api.getInputWrapperProps()}>
        <span {...api.getIndicatorProps()} />
        <input {...api.getHiddenInputProps()} />
        <input {...api.getValueProps()} />
      </div>
    </div>
  );
}
