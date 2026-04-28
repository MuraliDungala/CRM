import React, { useState, useMemo } from 'react';
import { ChevronUp, ChevronDown, Search, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import clsx from 'clsx';
import { Input } from '../UI/Input';
import { Badge } from '../UI/Badge';
import { Button } from '../UI/Button';

export function DataTable({
  columns,
  data,
  searchPlaceholder = 'Search...',
  itemsPerPage = 10,
  onRowClick,
  renderActions,
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortColumn, setSortColumn] = useState(null);
  const [sortDirection, setSortDirection] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({});

  // Filter and search
  const filteredData = useMemo(() => {
    return data.filter((row) => {
      // Search filter
      const searchMatch =
        searchTerm === '' ||
        columns.some((col) => {
          const value = row[col.key];
          return (
            value &&
            value.toString().toLowerCase().includes(searchTerm.toLowerCase())
          );
        });

      // Column filters
      const filterMatch = Object.entries(filters).every(([key, filterValue]) => {
        if (!filterValue || filterValue.length === 0) return true;
        return filterValue.includes(row[key]);
      });

      return searchMatch && filterMatch;
    });
  }, [data, searchTerm, filters, columns]);

  // Sort
  const sortedData = useMemo(() => {
    if (!sortColumn) return filteredData;

    return [...filteredData].sort((a, b) => {
      const aValue = a[sortColumn];
      const bValue = b[sortColumn];

      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return sortDirection === 'asc' ? aValue - bValue : bValue - aValue;
      }

      const aStr = String(aValue).toLowerCase();
      const bStr = String(bValue).toLowerCase();

      if (sortDirection === 'asc') {
        return aStr.localeCompare(bStr);
      } else {
        return bStr.localeCompare(aStr);
      }
    });
  }, [filteredData, sortColumn, sortDirection]);

  // Paginate
  const totalPages = Math.ceil(sortedData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = sortedData.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const handleSort = (columnKey) => {
    if (sortColumn === columnKey) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortColumn(columnKey);
      setSortDirection('asc');
    }
    setCurrentPage(1);
  };

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="flex gap-4 items-end">
        <div className="flex-1">
          <Input
            icon={Search}
            placeholder={searchPlaceholder}
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
      </div>

      {/* Table */}
      <div className="rounded-2xl border border-neutral-200 dark:border-neutral-700 overflow-hidden shadow-soft">
        <div className="overflow-x-auto">
          <table className="w-full">
            {/* Header */}
            <thead>
              <tr className="bg-neutral-50 dark:bg-neutral-800/50 border-b border-neutral-200 dark:border-neutral-700">
                {columns.map((col) => (
                  <th
                    key={col.key}
                    className={clsx(
                      'px-6 py-4 text-left text-sm font-semibold',
                      'text-neutral-900 dark:text-white',
                      'whitespace-nowrap',
                      col.sortable && 'cursor-pointer hover:bg-neutral-100 dark:hover:bg-neutral-700'
                    )}
                    onClick={
                      col.sortable ? () => handleSort(col.key) : undefined
                    }
                  >
                    <div className="flex items-center gap-2">
                      {col.label}
                      {col.sortable && (
                        <div className="flex flex-col -space-y-1">
                          <ChevronUp
                            size={14}
                            className={clsx(
                              'transition-colors',
                              sortColumn === col.key && sortDirection === 'asc'
                                ? 'text-primary-600'
                                : 'text-neutral-300 dark:text-neutral-600'
                            )}
                          />
                          <ChevronDown
                            size={14}
                            className={clsx(
                              'transition-colors',
                              sortColumn === col.key && sortDirection === 'desc'
                                ? 'text-primary-600'
                                : 'text-neutral-300 dark:text-neutral-600'
                            )}
                          />
                        </div>
                      )}
                    </div>
                  </th>
                ))}
                {renderActions && (
                  <th className="px-6 py-4 text-left text-sm font-semibold text-neutral-900 dark:text-white">
                    Actions
                  </th>
                )}
              </tr>
            </thead>

            {/* Body */}
            <tbody className="divide-y divide-neutral-200 dark:divide-neutral-700">
              {paginatedData.length > 0 ? (
                paginatedData.map((row, rowIndex) => (
                  <motion.tr
                    key={rowIndex}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className={clsx(
                      'transition-colors',
                      rowIndex % 2 === 0
                        ? 'bg-white dark:bg-neutral-900/50'
                        : 'bg-neutral-50 dark:bg-neutral-800/30',
                      'hover:bg-primary-50 dark:hover:bg-primary-900/20 cursor-pointer'
                    )}
                    onClick={() => onRowClick?.(row)}
                  >
                    {columns.map((col) => (
                      <td
                        key={col.key}
                        className="px-6 py-4 text-sm text-neutral-900 dark:text-white"
                      >
                        {col.render ? col.render(row[col.key], row) : row[col.key]}
                      </td>
                    ))}
                    {renderActions && (
                      <td className="px-6 py-4 text-sm">
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="flex gap-2"
                        >
                          {renderActions(row)}
                        </div>
                      </td>
                    )}
                  </motion.tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={columns.length + (renderActions ? 1 : 0)}
                    className="px-6 py-12 text-center"
                  >
                    <div className="space-y-2">
                      <p className="text-neutral-500 dark:text-neutral-400">
                        No data found
                      </p>
                      <p className="text-sm text-neutral-400 dark:text-neutral-500">
                        Try adjusting your search or filters
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between pt-4">
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, sortedData.length)} of{' '}
            {sortedData.length} results
          </p>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              icon={ChevronLeft}
              iconPosition="left"
            >
              Previous
            </Button>
            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i + 1}
                  onClick={() => setCurrentPage(i + 1)}
                  className={clsx(
                    'w-8 h-8 rounded-lg font-medium transition-colors',
                    currentPage === i + 1
                      ? 'bg-primary-600 text-white'
                      : 'hover:bg-neutral-100 dark:hover:bg-neutral-700 text-neutral-900 dark:text-white'
                  )}
                >
                  {i + 1}
                </button>
              ))}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              icon={ChevronRight}
              iconPosition="right"
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
