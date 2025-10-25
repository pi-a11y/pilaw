
import React, { useState, useMemo } from 'react';
import { FilterIcon, ChevronUpIcon, ChevronDownIcon, ChevronsLeftIcon, ChevronLeftIcon, ChevronRightIcon, ChevronsRightIcon } from './icons';

// T is the type of the data item, e.g., Task, Document
export interface ColumnDef<T> {
  key: keyof T | string; // string for custom/computed keys
  label: string;
  render?: (item: T) => React.ReactNode;
  sortable?: boolean;
  headerClassName?: string;
  cellClassName?: string;
}

interface DataGridProps<T> {
  data: T[];
  columns: ColumnDef<T>[];
  onRowClick?: (item: T) => void;
  initialPageSize?: number;
}

type SortConfig<T> = {
  key: keyof T | string;
  direction: 'asc' | 'desc';
} | null;

const SortableHeader = <T,>({
  column,
  sortConfig,
  onSort,
}: {
  column: ColumnDef<T>;
  sortConfig: SortConfig<T>;
  onSort: (key: keyof T | string) => void;
}) => {
  if (!column.sortable) {
    return (
      <th className={`px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider ${column.headerClassName}`}>
        {column.label}
      </th>
    );
  }

  const isActive = sortConfig?.key === column.key;
  const direction = isActive ? sortConfig.direction : 'asc';

  return (
    <th
      className={`px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer ${column.headerClassName}`}
      onClick={() => onSort(column.key)}
    >
      <div className="flex items-center justify-between">
        <span>{column.label}</span>
        <div className="flex flex-col">
          {isActive ? (
            direction === 'asc' ? <ChevronUpIcon className="w-4 h-4 text-blue-500" /> : <ChevronDownIcon className="w-4 h-4 text-blue-500" />
          ) : (
            <FilterIcon className="w-4 h-4 text-gray-400" />
          )}
        </div>
      </div>
    </th>
  );
};

export const DataGrid = <T extends { id: string | number }>(
  { data, columns, onRowClick, initialPageSize = 10 }: DataGridProps<T>
) => {
  const [sortConfig, setSortConfig] = useState<SortConfig<T>>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);

  const handleSort = (key: keyof T | string) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const sortedData = useMemo(() => {
    if (!sortConfig) return data;
    
    return [...data].sort((a, b) => {
      const aValue = a[sortConfig.key as keyof T];
      const bValue = b[sortConfig.key as keyof T];

      if (aValue === null || aValue === undefined) return 1;
      if (bValue === null || bValue === undefined) return -1;

      if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
  }, [data, sortConfig]);

  const totalPages = Math.ceil(sortedData.length / pageSize);
  const paginatedData = sortedData.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              {columns.map((col) => (
                <SortableHeader key={String(col.key)} column={col} sortConfig={sortConfig} onSort={handleSort} />
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {paginatedData.map((item) => (
              <tr 
                key={item.id} 
                className={`hover:bg-gray-50 ${onRowClick ? 'cursor-pointer' : ''}`}
                onClick={() => onRowClick?.(item)}
              >
                {columns.map((col) => (
                  <td key={`${item.id}-${String(col.key)}`} className={`px-4 py-3 whitespace-nowrap text-sm ${col.cellClassName || 'text-gray-500'}`}>
                    {col.render ? col.render(item) : (item[col.key as keyof T] as React.ReactNode) || '—'}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between py-3 px-4 border-t border-gray-200">
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <span>Page Size:</span>
          <select
            value={pageSize}
            onChange={(e) => { setPageSize(Number(e.target.value)); setCurrentPage(1); }}
            className="border border-gray-300 rounded-md p-1"
          >
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
          </select>
        </div>
        <div className="text-sm text-gray-600">
          {`${Math.min((currentPage - 1) * pageSize + 1, data.length)} to ${Math.min(currentPage * pageSize, data.length)} of ${data.length}`}
        </div>
        <div className="flex items-center space-x-2">
          <button onClick={() => handlePageChange(1)} disabled={currentPage === 1} className="p-1 disabled:opacity-50 disabled:cursor-not-allowed"><ChevronsLeftIcon className="w-5 h-5" /></button>
          <button onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1} className="p-1 disabled:opacity-50 disabled:cursor-not-allowed"><ChevronLeftIcon className="w-5 h-5" /></button>
          <span className="text-sm text-gray-600">{`Page ${currentPage} of ${totalPages > 0 ? totalPages : 1}`}</span>
          <button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages || totalPages === 0} className="p-1 disabled:opacity-50 disabled:cursor-not-allowed"><ChevronRightIcon className="w-5 h-5" /></button>
          <button onClick={() => handlePageChange(totalPages)} disabled={currentPage === totalPages || totalPages === 0} className="p-1 disabled:opacity-50 disabled:cursor-not-allowed"><ChevronsRightIcon className="w-5 h-5" /></button>
        </div>
      </div>
    </div>
  );
};

export default DataGrid;
