import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { DataTable } from '../DataTable';

type Row = { id: number; name: string };

const data: Row[] = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
];

const columns = [
  { key: 'id', header: 'ID', cell: (row: Row) => row.id },
  { key: 'name', header: 'Name', cell: (row: Row) => row.name },
];

describe('DataTable', () => {
  it('renders headers and rows', () => {
    render(<DataTable data={data} columns={columns} />);
    expect(screen.getByText('ID')).toBeInTheDocument();
    expect(screen.getByText('Name')).toBeInTheDocument();
    expect(screen.getByText('Alice')).toBeInTheDocument();
    expect(screen.getByText('Bob')).toBeInTheDocument();
  });
});
