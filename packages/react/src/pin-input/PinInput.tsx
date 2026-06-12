import { usePinInput } from './usePinInput';
import type { PinInputProps } from './index.types';

export function PinInput(props: PinInputProps) {
  const api = usePinInput(props);

  return (
    <div {...api.getRootProps()}>
      {Array.from({ length: api.length }).map((_, index) => (
        <input key={index} {...api.getInputProps(index)} />
      ))}
    </div>
  );
}
