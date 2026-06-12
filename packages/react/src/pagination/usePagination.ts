import { useMemo } from 'react';
import { paginationSlots } from '@kedataindo/slots';
import { tw } from '../tw-merge';
import type { PaginationProps } from './index.types';

export function usePagination(props: PaginationProps) {
  const slots = useMemo(() => paginationSlots({ withParts: true }), []);
  const page = props.page ?? 1;
  const totalPages = props.totalPages ?? 1;

  const goTo = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      props.onPageChange?.(newPage);
    }
  };

  const pages = useMemo(() => {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }, [totalPages]);

  const getRootProps = () => ({
    className: tw(slots.root(), props.classNames?.root, props.className),
    'data-testid': props['data-testid'],
  });

  const getItemProps = (itemPage: number) => ({
    className: tw(
      slots.item(),
      itemPage === page && 'bg-palette-500 text-white',
      props.classNames?.item,
    ),
    onClick: () => goTo(itemPage),
    'aria-current': itemPage === page ? ('page' as const) : undefined,
  });

  const getPrevProps = () => ({
    className: tw(slots.prevTrigger(), props.classNames?.prevTrigger),
    onClick: () => goTo(page - 1),
    disabled: page <= 1,
  });

  const getNextProps = () => ({
    className: tw(slots.nextTrigger(), props.classNames?.nextTrigger),
    onClick: () => goTo(page + 1),
    disabled: page >= totalPages,
  });

  return {
    page,
    totalPages,
    pages,
    getRootProps,
    getItemProps,
    getPrevProps,
    getNextProps,
  };
}
