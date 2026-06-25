import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { ChartCard, DataTable, VarianceIndicator } from '../components';
import { assetsData, calculateTotals, getAssetBreakdownData } from '../data/mockData';
import { Building2, Wallet, Package, Lightbulb, TrendingUp, TrendingDown } from 'lucide-react';

type ViewMode = 'overview' | 'detail';

const COLORS = ['#3b82f6', '#10b981', '#a855f7', '#f59e0b', '#ef4444'];

export const AssetsPage: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('overview');
  const totals = calculateTotals();
  const breakdownData = getAssetBreakdownData();

  const formatCurrency = (value: number) => {
    if (Math.abs(value) >= 1000000) {
      return `$${(value / 1000000).toFixed(2)}M`;
    } else if (Math.abs(value) >= 1000) {
      return `$${(value / 1000).toFixed(0)}K`;
    }
    return `$${value.toLocaleString()}`;
  };

  const currentAssets = assetsData.filter((a) => a.category === 'current');
  const fixedAssets = assetsData.filter((a) => a.category === 'fixed');
  const intangibleAssets = assetsData.filter((a) => a.category === 'intangible');

  // Prepare horizontal bar chart data
  const assetComparisonData = assetsData.map((asset) => ({
    name: asset.name.length > 20 ? asset.name.substring(0, 20) + '...' : asset.name,
    Current: asset.value,
    Previous: asset.previousValue,
  }));

  // Custom label for pie chart
  const renderCustomLabel = ({ name, percent }: { name: string; percent: number }) => {
    return `${name}: ${(percent * 100).toFixed(0)}%`;
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'current':
        return <Wallet className="w-5 h-5 text-blue-600" />;
      case 'fixed':
        return <Building2 className="w-5 h-5 text-green-600" />;
      case 'intangible':
        return <Lightbulb className="w-5 h-5 text-purple-600" />;
      default:
        return <Package className="w-5 h-5 text-gray-600" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Assets</h1>
          <p className="text-gray-500 mt-1">Company assets breakdown and analysis</p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-2">
          {(['overview', 'detail'] as ViewMode[]).map((mode) => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
                viewMode === mode
                  ? 'bg-primary-500 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {mode.charAt(0).toUpperCase() + mode.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Assets</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(totals.totalAssets)}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <Building2 className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Current Assets</p>
              <p className="text-2xl font-bold text-blue-600">{formatCurrency(totals.totalCurrentAssets)}</p>
              <p className="text-sm text-gray-400 mt-1">{((totals.totalCurrentAssets / totals.totalAssets) * 100).toFixed(1)}% of total</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <Wallet className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Fixed Assets</p>
              <p className="text-2xl font-bold text-green-600">{formatCurrency(totals.totalFixedAssets)}</p>
              <p className="text-sm text-gray-400 mt-1">{((totals.totalFixedAssets / totals.totalAssets) * 100).toFixed(1)}% of total</p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <Building2 className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Intangible Assets</p>
              <p className="text-2xl font-bold text-purple-600">{formatCurrency(totals.totalIntangibleAssets)}</p>
              <p className="text-sm text-gray-400 mt-1">{((totals.totalIntangibleAssets / totals.totalAssets) * 100).toFixed(1)}% of total</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <Lightbulb className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Asset Composition" subtitle="Breakdown by category">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={breakdownData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                >
                  {breakdownData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number) => formatCurrency(value)}
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Asset Values" subtitle="Current vs Previous period">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                layout="vertical"
                data={assetComparisonData.slice(0, 8)}
                margin={{ top: 20, right: 30, left: 100, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis type="number" tickFormatter={(value) => formatCurrency(value)} tick={{ fontSize: 10 }} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 10 }} width={100} />
                <Tooltip
                  formatter={(value: number) => formatCurrency(value)}
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Bar dataKey="Current" fill="#3b82f6" radius={[0, 4, 4, 0]} />
                <Bar dataKey="Previous" fill="#94a3b8" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>

      {/* Asset Categories Detail */}
      {viewMode === 'detail' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Current Assets */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100 bg-blue-50">
              <div className="flex items-center space-x-2">
                <Wallet className="w-5 h-5 text-blue-600" />
                <h3 className="text-lg font-semibold text-blue-800">Current Assets</h3>
              </div>
              <p className="text-sm text-blue-600 mt-1">{formatCurrency(totals.totalCurrentAssets)}</p>
            </div>
            <div className="divide-y divide-gray-100">
              {currentAssets.map((asset) => (
                <div key={asset.id} className="p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{asset.name}</p>
                      {asset.description && (
                        <p className="text-xs text-gray-500 mt-0.5">{asset.description}</p>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-gray-900">{formatCurrency(asset.value)}</p>
                      <div className="flex items-center justify-end mt-1">
                        {asset.changePercent > 0 ? (
                          <TrendingUp className="w-3 h-3 text-green-500 mr-1" />
                        ) : asset.changePercent < 0 ? (
                          <TrendingDown className="w-3 h-3 text-red-500 mr-1" />
                        ) : null}
                        <span className={`text-xs ${asset.changePercent >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {asset.changePercent >= 0 ? '+' : ''}{asset.changePercent.toFixed(1)}%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Fixed Assets */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100 bg-green-50">
              <div className="flex items-center space-x-2">
                <Building2 className="w-5 h-5 text-green-600" />
                <h3 className="text-lg font-semibold text-green-800">Fixed Assets</h3>
              </div>
              <p className="text-sm text-green-600 mt-1">{formatCurrency(totals.totalFixedAssets)}</p>
            </div>
            <div className="divide-y divide-gray-100">
              {fixedAssets.map((asset) => (
                <div key={asset.id} className="p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{asset.name}</p>
                      {asset.description && (
                        <p className="text-xs text-gray-500 mt-0.5">{asset.description}</p>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-gray-900">{formatCurrency(asset.value)}</p>
                      <div className="flex items-center justify-end mt-1">
                        {asset.changePercent > 0 ? (
                          <TrendingUp className="w-3 h-3 text-green-500 mr-1" />
                        ) : asset.changePercent < 0 ? (
                          <TrendingDown className="w-3 h-3 text-red-500 mr-1" />
                        ) : null}
                        <span className={`text-xs ${asset.changePercent >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {asset.changePercent >= 0 ? '+' : ''}{asset.changePercent.toFixed(1)}%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Intangible Assets */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100 bg-purple-50">
              <div className="flex items-center space-x-2">
                <Lightbulb className="w-5 h-5 text-purple-600" />
                <h3 className="text-lg font-semibold text-purple-800">Intangible Assets</h3>
              </div>
              <p className="text-sm text-purple-600 mt-1">{formatCurrency(totals.totalIntangibleAssets)}</p>
            </div>
            <div className="divide-y divide-gray-100">
              {intangibleAssets.map((asset) => (
                <div key={asset.id} className="p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{asset.name}</p>
                      {asset.description && (
                        <p className="text-xs text-gray-500 mt-0.5">{asset.description}</p>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-gray-900">{formatCurrency(asset.value)}</p>
                      <div className="flex items-center justify-end mt-1">
                        {asset.changePercent > 0 ? (
                          <TrendingUp className="w-3 h-3 text-green-500 mr-1" />
                        ) : asset.changePercent < 0 ? (
                          <TrendingDown className="w-3 h-3 text-red-500 mr-1" />
                        ) : null}
                        <span className={`text-xs ${asset.changePercent >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {asset.changePercent >= 0 ? '+' : ''}{asset.changePercent.toFixed(1)}%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Data Table */}
      {viewMode === 'overview' && (
        <DataTable
          title="Asset Details"
          subtitle="All assets with period-over-period changes"
          columns={[
            {
              key: 'category',
              header: 'Category',
              render: (item) => (
                <div className="flex items-center space-x-2">
                  {getCategoryIcon(item.category)}
                  <span className="capitalize">{item.category.replace('_', ' ')}</span>
                </div>
              ),
            },
            { key: 'name', header: 'Asset Name' },
            {
              key: 'value',
              header: 'Current Value',
              align: 'right',
              render: (item) => <span className="font-semibold">{formatCurrency(item.value)}</span>,
            },
            {
              key: 'previousValue',
              header: 'Previous Value',
              align: 'right',
              render: (item) => <span className="text-gray-500">{formatCurrency(item.previousValue)}</span>,
            },
            {
              key: 'changePercent',
              header: 'Change',
              align: 'right',
              render: (item) => <VarianceIndicator value={item.changePercent} />,
            },
          ]}
          data={assetsData}
        />
      )}
    </div>
  );
};
