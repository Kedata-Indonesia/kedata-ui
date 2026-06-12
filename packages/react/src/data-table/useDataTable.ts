import { useMemo } from 'react';
import { dataTableSlots } from '@kedataindo/slots';
import { tw } from '../tw-merge';
import type { DataTableProps } from './index.types';

export function useDataTable<T>(props: DataTableProps<T>) {
  const slots = useMemo(() => dataTableSlots({}), []);

  const getRootProps = () => ({
    className: tw(slots.root(), props.classNames?.root, props.className),
    'data-testid': props['data-testid'],
  });

  const getBodyProps = () => ({
    className: tw(slots.body(), props.classNames?.body),
  });

  const getTableProps = () => ({
    className: tw(slots.table(), props.classNames?.table),
  });

  const getTableHeaderProps = () => ({
    className: tw(slots.tableHeader(), props.classNames?.tableHeader),
  });

  const getTableHeadProps = () => ({
    className: tw(slots.tableHead(), props.classNames?.tableHead),
  });

  const getTableBodyProps = () => ({
    className: tw(slots.tableBody(), props.classNames?.tableBody),
  });

  const getTableRowProps = (index: number) => ({
    className: tw(slots.tableRow(), props.classNames?.tableRow),
    key: props.getRowKey?.(props.data[index], index) ?? index,
  });

  const getTableCellProps = () => ({
    className: tw(slots.tableCell(), props.classNames?.tableCell),
  });

  const getFooterProps = () => ({
    className: tw(slots.footer(), props.classNames?.footer),
  });

  return {
    data: props.data,
    columns: props.columns,
    getRootProps,
    getBodyProps,
    getTableProps,
    getTableHeaderProps,
    getTableHeadProps,
    getTableBodyProps,
    getTableRowProps,
    getTableCellProps,
    getFooterProps,
  };
}
