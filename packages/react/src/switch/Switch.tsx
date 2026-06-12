import { useSwitch } from './useSwitch';
import type { SwitchProps } from './index.types';

export function Switch(props: SwitchProps) {
  const api = useSwitch(props);

  return (
    <label {...api.getRootProps()}>
      <span {...api.getControlProps()}>
        <input {...api.getHiddenInputProps()} />
        <span {...api.getThumbProps()} />
      </span>
      {api.children && <span {...api.getLabelProps()}>{api.children}</span>}
    </label>
  );
}
