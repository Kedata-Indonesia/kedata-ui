import { useMemo } from 'react';
import { feedbackSlots } from '@kedataindo/slots';
import { tw } from '../tw-merge';
import { useColorPalette } from '../use-color-palette';
import type { FeedbackProps } from './index.types';

export function useFeedback(props: FeedbackProps) {
  const colorPaletteClass = useColorPalette(props.colorPalette);
  const slots = useMemo(() => feedbackSlots({ withParts: true }), []);

  const getRootProps = () => ({
    className: tw(
      slots.root(),
      colorPaletteClass,
      props.classNames?.root,
      props.className,
    ),
    role: 'alert',
    'data-testid': props['data-testid'],
  });

  const getIconProps = () => ({
    className: tw(slots.icon(), props.classNames?.icon),
    'aria-hidden': true,
  });

  const getTitleProps = () => ({
    className: tw(slots.title(), props.classNames?.title),
  });

  const getMessageProps = () => ({
    className: tw(slots.message(), props.classNames?.message),
  });

  return {
    children: props.children,
    title: props.title,
    icon: props.icon,
    getRootProps,
    getIconProps,
    getTitleProps,
    getMessageProps,
  };
}
