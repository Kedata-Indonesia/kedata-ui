import { useMemo, useState } from 'react';
import { avatarSlots } from '@kedataindo/slots';
import { tw } from '../tw-merge';
import type { AvatarProps } from './index.types';

export function useAvatar(props: AvatarProps) {
  const [hasError, setHasError] = useState(false);
  const slots = useMemo(() => avatarSlots({ withParts: true }), []);

  const showFallback = !props.src || hasError;

  const getRootProps = () => ({
    className: tw(slots.root(), props.classNames?.root, props.className),
    'data-testid': props['data-testid'],
  });

  const getImageProps = () => ({
    className: tw(slots.image(), props.classNames?.image),
    src: props.src,
    alt: props.alt ?? '',
    onError: () => setHasError(true),
  });

  const getFallbackProps = () => ({
    className: tw(slots.fallback(), props.classNames?.fallback),
  });

  return {
    showFallback,
    fallback: props.fallback,
    getRootProps,
    getImageProps,
    getFallbackProps,
  };
}
