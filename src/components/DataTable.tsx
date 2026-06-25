import React from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';

interface Column<T> {
  key: keyof T | string;
  header: string;
  render?: (item: T) => React.ReactNode;
  align?: 'left' | 'center' | 'right';
  width?: string;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  title?: string;
  subtitle?: string;
  groupBy?: keyof T;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function DataTable<T extends Record<string, any>>({
  columns,
  data,
  title,
  subtitle,
  groupBy,
}: DataTableProps<T>) {
  const formatCurrency = (value: number) => {
    if (Math.abs(value) >= 1000000) {
      return `$${(value / 1000000).toFixed(2)}M`;
    } else if (Math.abs(value) >= 1000) {
      return `$${(value / 1000).toFixed(0)}K`;
    }
    return `$${value.toLocaleString()}`;
  };

  const renderValue = (item: T, column: Column<T>) => {
    if (column.render) {
      return column.render(item);
    }
    const value = item[column.key as keyof T];
    if (typeof value === 'number') {
      return formatCurrency(value);
    }
    return String(value);
  };

  const getAlignClass = (align: Column<T>['align'] = 'left') => {
    switch (align) {
      case 'center':
        return 'text-center';
      case 'right':
        return 'text-right';
      default:
        return 'text-left';
    }
  };

  // Group data if groupBy is specified
  const groupedData = groupBy
    ? data.reduce((acc, item) => {
        const groupKey = String(item[groupBy]);
        if (!acc[groupKey]) {
          acc[groupKey] = [];
        }
        acc[groupKey].push(item);
        return acc;
      }, {} as Record<string, T[]>)
    : null;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      {(title || subtitle) && (
        <div className="p-4 border-b border-gray-100">
          {title && <h3 className="text-lg font-semibold text-gray-900">{title}</h3>}
          {subtitle && <p className="text-sm text-gray-500 mt-0.5">{subtitle}</p>}
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50">
              {columns.map((column, index) => (
                <th
                  key={index}
                  className={`px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider ${getAlignClass(column.align)}`}
                  style={{ width: column.width }}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {groupedData
              ? Object.entries(groupedData).map(([groupKey, items]) => (
                  <React.Fragment key={groupKey}>
                    <tr className="bg-gray-50">
                      <td
                        colSpan={columns.length}
                        className="px-4 py-2 text-sm font-semibold text-gray-700"
                      >
                        {groupKey}
                      </td>
                    </tr>
                    {items.map((item, index) => (
                      <tr
                        key={index}
                        className="hover:bg-gray-50 transition-colors"
                      >
                        {columns.map((column, colIndex) => (
                          <td
                            key={colIndex}
                            className={`px-4 py-3 text-sm text-gray-900 ${getAlignClass(column.align)}`}
                          >
                            {renderValue(item, column)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </React.Fragment>
                ))
              : data.map((item, index) => (
                  <tr
                    key={index}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    {columns.map((column, colIndex) => (
                      <td
                        key={colIndex}
                        className={`px-4 py-3 text-sm text-gray-900 ${getAlignClass(column.align)}`}
                      >
                        {renderValue(item, column)}
                      </td>
                    ))}
                  </tr>
                ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Variance indicator component
interface VarianceIndicatorProps {
  value: number;
  showIcon?: boolean;
}

export const VarianceIndicator: React.FC<VarianceIndicatorProps> = ({
  value,
  showIcon = true,
}) => {
  const isPositive = value > 0;
  const isNeutral = value === 0;

  const colorClass = isNeutral
    ? 'text-gray-500'
    : isPositive
    ? 'text-green-600'
    : 'text-red-600';

  const bgClass = isNeutral
    ? 'bg-gray-100'
    : isPositive
    ? 'bg-green-100'
    : 'bg-red-100';

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${colorClass} ${bgClass}`}>
      {showIcon && (
        isPositive ? (
          <ChevronUp className="w-3 h-3 mr-0.5" />
        ) : !isNeutral ? (
          <ChevronDown className="w-3 h-3 mr-0.5" />
        ) : null
      )}
      {isPositive ? '+' : ''}{value.toFixed(1)}%
    </span>
  );
};
