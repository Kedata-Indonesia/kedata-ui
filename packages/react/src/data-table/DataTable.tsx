import { useDataTable } from './useDataTable';
import type { DataTableProps } from './index.types';

export function DataTable<T>(props: DataTableProps<T>) {
  const api = useDataTable(props);

  return (
    <div {...api.getRootProps()}>
      <div {...api.getBodyProps()}>
        <table {...api.getTableProps()}>
          <thead {...api.getTableHeaderProps()}>
            <tr>
              {api.columns.map((column) => (
                <th key={column.key} {...api.getTableHeadProps()}>
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody {...api.getTableBodyProps()}>
            {api.data.map((row, rowIndex) => {
              const rowProps = api.getTableRowProps(rowIndex);
              return (
                <tr key={rowProps.key} className={rowProps.className}>
                  {api.columns.map((column) => (
                    <td key={`${column.key}-${rowIndex}`} {...api.getTableCellProps()}>
                      {column.cell(row)}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div {...api.getFooterProps()} />
    </div>
  );
}
