import React, { useState, useMemo, useCallback } from 'react';
import { ChevronUp, ChevronDown, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Checkbox } from '@/components/ui/checkbox';
import { DataTableProps, Column, SortConfig } from '@/types/table';

export function DataTable<T extends Record<string, any>>({
  data,
  columns,
  loading = false,
  selectable = false,
  multiSelect = true,
  onRowSelect,
  className,
}: DataTableProps<T>) {
  const [selectedRows, setSelectedRows] = useState<T[]>([]);
  const [sortConfig, setSortConfig] = useState<SortConfig | null>(null);

  // Sort data based on current sort configuration
  const sortedData = useMemo(() => {
    if (!sortConfig) return data;

    return [...data].sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];

      if (aValue === bValue) return 0;

      const comparison = aValue < bValue ? -1 : 1;
      return sortConfig.direction === 'asc' ? comparison : -comparison;
    });
  }, [data, sortConfig]);

  // Handle column header click for sorting
  const handleSort = useCallback((column: Column<T>) => {
    if (!column.sortable) return;

    setSortConfig(current => {
      if (!current || current.key !== column.key) {
        return { key: column.key, direction: 'asc' };
      }
      if (current.direction === 'asc') {
        return { key: column.key, direction: 'desc' };
      }
      return null; // Remove sorting
    });
  }, []);

  // Handle row selection
  const handleRowSelect = useCallback((row: T, checked: boolean) => {
    const newSelectedRows = multiSelect 
      ? checked 
        ? [...selectedRows, row]
        : selectedRows.filter(r => r !== row)
      : checked ? [row] : [];

    setSelectedRows(newSelectedRows);
    onRowSelect?.(newSelectedRows);
  }, [selectedRows, multiSelect, onRowSelect]);

  // Handle select all
  const handleSelectAll = useCallback((checked: boolean) => {
    const newSelectedRows = checked ? [...sortedData] : [];
    setSelectedRows(newSelectedRows);
    onRowSelect?.(newSelectedRows);
  }, [sortedData, onRowSelect]);

  // Check if all rows are selected
  const isAllSelected = selectedRows.length === sortedData.length && sortedData.length > 0;
  const isIndeterminate = selectedRows.length > 0 && selectedRows.length < sortedData.length;

  // Render sort icon
  const renderSortIcon = (column: Column<T>) => {
    if (!column.sortable) return null;

    const isActive = sortConfig?.key === column.key;
    
    return (
      <div className="ml-1 flex flex-col">
        <ChevronUp 
          className={cn(
            "h-3 w-3 transition-colors",
            isActive && sortConfig?.direction === 'asc' 
              ? "text-primary" 
              : "text-muted-foreground"
          )}
        />
        <ChevronDown 
          className={cn(
            "h-3 w-3 -mt-1 transition-colors",
            isActive && sortConfig?.direction === 'desc' 
              ? "text-primary" 
              : "text-muted-foreground"
          )}
        />
      </div>
    );
  };

  // Loading state
  if (loading) {
    return (
      <div className={cn("bg-card rounded-lg border shadow-table", className)}>
        <div className="flex items-center justify-center py-24">
          <div className="flex items-center space-x-2 text-muted-foreground">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span>Loading data...</span>
          </div>
        </div>
      </div>
    );
  }

  // Empty state
  if (!loading && sortedData.length === 0) {
    return (
      <div className={cn("bg-card rounded-lg border shadow-table", className)}>
        <div className="flex items-center justify-center py-24">
          <div className="text-center">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-lg font-medium text-foreground mb-2">No data available</h3>
            <p className="text-muted-foreground">There are no records to display at this time.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("bg-card rounded-lg border shadow-table overflow-hidden animate-fade-in", className)}>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-table-header border-b border-table-border">
            <tr>
              {selectable && (
                <th className="w-12 px-4 py-3 text-left">
                  {multiSelect && (
                    <Checkbox
                      checked={isAllSelected}
                      ref={(el) => {
                        if (el) {
                          const checkbox = el.querySelector('input[type="checkbox"]') as HTMLInputElement;
                          if (checkbox) checkbox.indeterminate = isIndeterminate;
                        }
                      }}
                      onCheckedChange={handleSelectAll}
                      aria-label="Select all rows"
                    />
                  )}
                </th>
              )}
              {columns.map((column) => (
                <th
                  key={column.key}
                  className={cn(
                    "px-4 py-3 text-left text-sm font-medium text-foreground",
                    column.sortable && "cursor-pointer hover:bg-accent transition-colors",
                    "select-none"
                  )}
                  style={{ width: column.width }}
                  onClick={() => handleSort(column)}
                  role={column.sortable ? "button" : undefined}
                  tabIndex={column.sortable ? 0 : undefined}
                  onKeyDown={(e) => {
                    if (column.sortable && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      handleSort(column);
                    }
                  }}
                  aria-sort={
                    sortConfig?.key === column.key
                      ? sortConfig.direction === 'asc' ? 'ascending' : 'descending'
                      : 'none'
                  }
                >
                  <div className="flex items-center">
                    {column.title}
                    {renderSortIcon(column)}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-table-border">
            {sortedData.map((row, index) => {
              const isSelected = selectedRows.includes(row);
              
              return (
                <tr
                  key={index}
                  className={cn(
                    "transition-colors duration-150",
                    isSelected 
                      ? "bg-table-selected" 
                      : "hover:bg-table-hover",
                    selectable && "cursor-pointer"
                  )}
                  onClick={() => selectable && handleRowSelect(row, !isSelected)}
                  role={selectable ? "button" : undefined}
                  tabIndex={selectable ? 0 : undefined}
                  onKeyDown={(e) => {
                    if (selectable && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      handleRowSelect(row, !isSelected);
                    }
                  }}
                  aria-selected={selectable ? isSelected : undefined}
                >
                  {selectable && (
                    <td className="px-4 py-3">
                      <Checkbox
                        checked={isSelected}
                        onCheckedChange={(checked) => handleRowSelect(row, !!checked)}
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Select row ${index + 1}`}
                      />
                    </td>
                  )}
                  {columns.map((column) => {
                    const value = row[column.dataIndex];
                    const cellContent = column.render 
                      ? column.render(value, row, index)
                      : value;

                    return (
                      <td
                        key={column.key}
                        className="px-4 py-3 text-sm text-foreground"
                        style={{ width: column.width }}
                      >
                        {cellContent}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}