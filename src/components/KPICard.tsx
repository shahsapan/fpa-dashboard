import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { KPIMetric } from '../types';

interface KPICardProps {
  metric: KPIMetric;
  size?: 'sm' | 'md' | 'lg';
}

export const KPICard: React.FC<KPICardProps> = ({ metric, size = 'md' }) => {
  const formatValue = (value: number, format: KPIMetric['format']) => {
    switch (format) {
      case 'currency':
        if (value >= 1000000) {
          return `$${(value / 1000000).toFixed(2)}M`;
        } else if (value >= 1000) {
          return `$${(value / 1000).toFixed(0)}K`;
        }
        return `$${value.toLocaleString()}`;
      case 'percentage':
        return `${value.toFixed(1)}%`;
      case 'ratio':
        return value.toFixed(2);
      case 'number':
        return value.toLocaleString();
      default:
        return value.toString();
    }
  };

  const calculateChange = () => {
    if (metric.previousValue === 0) return 0;
    return ((metric.value - metric.previousValue) / metric.previousValue) * 100;
  };

  const change = calculateChange();
  const isPositive = change > 0;
  const isNeutral = change === 0;
  const isGoodChange = metric.isPositiveTrendGood ? isPositive : !isPositive;

  const TrendIcon = isNeutral ? Minus : isPositive ? TrendingUp : TrendingDown;
  const trendColor = isNeutral
    ? 'text-gray-500 bg-gray-100'
    : isGoodChange
    ? 'text-green-600 bg-green-100'
    : 'text-red-600 bg-red-100';

  const sizeClasses = {
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-6',
  };

  const valueSizeClasses = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-3xl',
  };

  return (
    <div className={`bg-white rounded-xl shadow-sm border border-gray-100 ${sizeClasses[size]} hover:shadow-md transition-shadow`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 mb-1">{metric.label}</p>
          <p className={`${valueSizeClasses[size]} font-bold text-gray-900`}>
            {formatValue(metric.value, metric.format)}
          </p>
        </div>
        <div className={`p-2 rounded-lg ${trendColor}`}>
          <TrendIcon className="w-4 h-4" />
        </div>
      </div>
      <div className="mt-3 flex items-center space-x-2">
        <span className={`text-sm font-medium ${isGoodChange ? 'text-green-600' : isNeutral ? 'text-gray-500' : 'text-red-600'}`}>
          {isPositive ? '+' : ''}{change.toFixed(1)}%
        </span>
        <span className="text-sm text-gray-400">vs last period</span>
      </div>
    </div>
  );
};

interface KPIGridProps {
  metrics: KPIMetric[];
}

export const KPIGrid: React.FC<KPIGridProps> = ({ metrics }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric, index) => (
        <KPICard key={index} metric={metric} />
      ))}
    </div>
  );
};
