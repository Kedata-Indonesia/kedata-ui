import { useMemo } from 'react';
import { chatBubbleSlots } from '@kedataindo/slots';
import { tw } from '../tw-merge';
import { useColorPalette } from '../use-color-palette';
import type { ChatBubbleProps } from './index.types';

export function useChatBubble(props: ChatBubbleProps) {
  const colorPaletteClass = useColorPalette(props.colorPalette);
  const slots = useMemo(
    () =>
      chatBubbleSlots({
        variant: props.variant,
        withParts: true,
      }),
    [props.variant],
  );

  const getRootProps = () => ({
    className: tw(
      slots.root(),
      colorPaletteClass,
      props.classNames?.root,
      props.className,
    ),
    'data-variant': props.variant,
    'data-testid': props['data-testid'],
  });

  const getBubbleProps = () => ({
    className: tw(slots.bubble(), props.classNames?.bubble),
  });

  const getTimeProps = () => ({
    className: tw(slots.time(), props.classNames?.time),
  });

  const getFooterProps = () => ({
    className: tw(slots.footer(), props.classNames?.footer),
  });

  return {
    children: props.children,
    time: props.time,
    footer: props.footer,
    getRootProps,
    getBubbleProps,
    getTimeProps,
    getFooterProps,
  };
}
