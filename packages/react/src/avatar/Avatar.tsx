import { useAvatar } from './useAvatar';
import type { AvatarProps } from './index.types';

export function Avatar(props: AvatarProps) {
  const api = useAvatar(props);

  return (
    <div {...api.getRootProps()}>
      {api.showFallback ? (
        <span {...api.getFallbackProps()}>{api.fallback}</span>
      ) : (
        <img {...api.getImageProps()} />
      )}
    </div>
  );
}
