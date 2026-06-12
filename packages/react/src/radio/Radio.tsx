import { useRadio } from './useRadio';
import type { RadioProps } from './index.types';

export function Radio(props: RadioProps) {
  const api = useRadio(props);

  return (
    <label {...api.getRootProps()}>
      <span {...api.getControlProps()}>
        <input {...api.getHiddenInputProps()} />
        <span {...api.getIndicatorProps()} />
      </span>
      {api.children && <span {...api.getLabelProps()}>{api.children}</span>}
    </label>
  );
}
