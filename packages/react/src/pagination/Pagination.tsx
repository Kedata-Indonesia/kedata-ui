import { usePagination } from './usePagination';
import type { PaginationProps } from './index.types';

export function Pagination(props: PaginationProps) {
  const api = usePagination(props);

  return (
    <div {...api.getRootProps()}>
      <button type="button" {...api.getPrevProps()}>
        Prev
      </button>
      {api.pages.map((page) => (
        <button key={page} type="button" {...api.getItemProps(page)}>
          {page}
        </button>
      ))}
      <button type="button" {...api.getNextProps()}>
        Next
      </button>
    </div>
  );
}
