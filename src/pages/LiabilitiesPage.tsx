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
import { liabilitiesData, calculateTotals, getLiabilityBreakdownData } from '../data/mockData';
import { CreditCard, Clock, Calendar, Percent, TrendingUp, TrendingDown, AlertTriangle } from 'lucide-react';

type ViewMode = 'overview' | 'detail' | 'maturity';

const COLORS = ['#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#a855f7'];

export const LiabilitiesPage: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('overview');
  const totals = calculateTotals();
  const breakdownData = getLiabilityBreakdownData();

  const formatCurrency = (value: number) => {
    if (Math.abs(value) >= 1000000) {
      return `$${(value / 1000000).toFixed(2)}M`;
    } else if (Math.abs(value) >= 1000) {
      return `$${(value / 1000).toFixed(0)}K`;
    }
    return `$${value.toLocaleString()}`;
  };

  const currentLiabilities = liabilitiesData.filter((l) => l.category === 'current');
  const longTermLiabilities = liabilitiesData.filter((l) => l.category === 'long_term');

  // Calculate debt metrics
  const totalDebt = liabilitiesData
    .filter((l) => l.name.toLowerCase().includes('debt') || l.name.toLowerCase().includes('loan') || l.name.toLowerCase().includes('bond'))
    .reduce((sum, l) => sum + l.amount, 0);

  const debtToEquityRatio = totals.totalLiabilities / totals.totalEquity;
  const currentRatio = totals.totalCurrentAssets / totals.totalCurrentLiabilities;

  // Prepare comparison data
  const liabilityComparisonData = liabilitiesData.map((liability) => ({
    name: liability.name.length > 18 ? liability.name.substring(0, 18) + '...' : liability.name,
    Current: liability.amount,
    Previous: liability.previousAmount,
  }));

  // Interest-bearing debt analysis
  const interestBearingDebt = liabilitiesData.filter((l) => l.interestRate !== undefined);
  const weightedAvgRate = interestBearingDebt.reduce((sum, l) => sum + (l.interestRate || 0) * l.amount, 0) /
    interestBearingDebt.reduce((sum, l) => sum + l.amount, 0);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Liabilities</h1>
          <p className="text-gray-500 mt-1">Company obligations and debt analysis</p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-2">
          {(['overview', 'detail', 'maturity'] as ViewMode[]).map((mode) => (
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
              <p className="text-sm text-gray-500">Total Liabilities</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(totals.totalLiabilities)}</p>
            </div>
            <div className="p-3 bg-red-100 rounded-lg">
              <CreditCard className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Current Liabilities</p>
              <p className="text-2xl font-bold text-orange-600">{formatCurrency(totals.totalCurrentLiabilities)}</p>
              <p className="text-sm text-gray-400 mt-1">Due within 1 year</p>
            </div>
            <div className="p-3 bg-orange-100 rounded-lg">
              <Clock className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Long-term Liabilities</p>
              <p className="text-2xl font-bold text-blue-600">{formatCurrency(totals.totalLongTermLiabilities)}</p>
              <p className="text-sm text-gray-400 mt-1">Due after 1 year</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Debt-to-Equity</p>
              <p className="text-2xl font-bold text-gray-900">{debtToEquityRatio.toFixed(2)}</p>
              <p className={`text-sm mt-1 ${debtToEquityRatio < 1 ? 'text-green-600' : 'text-orange-600'}`}>
                {debtToEquityRatio < 1 ? 'Healthy' : 'Monitor'}
              </p>
            </div>
            <div className={`p-3 rounded-lg ${debtToEquityRatio < 1 ? 'bg-green-100' : 'bg-orange-100'}`}>
              <Percent className={`w-6 h-6 ${debtToEquityRatio < 1 ? 'text-green-600' : 'text-orange-600'}`} />
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Capital Structure" subtitle="Liabilities vs Equity">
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

        <ChartCard title="Liability Comparison" subtitle="Current vs Previous period">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                layout="vertical"
                data={liabilityComparisonData.slice(0, 7)}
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
                <Bar dataKey="Current" fill="#ef4444" radius={[0, 4, 4, 0]} />
                <Bar dataKey="Previous" fill="#94a3b8" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>

      {/* Debt Metrics Panel */}
      {viewMode === 'maturity' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Debt Maturity & Interest Analysis</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-500">Total Interest-Bearing Debt</p>
              <p className="text-xl font-bold text-gray-900 mt-1">{formatCurrency(totalDebt)}</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-500">Weighted Avg. Interest Rate</p>
              <p className="text-xl font-bold text-gray-900 mt-1">{weightedAvgRate.toFixed(2)}%</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-500">Current Ratio</p>
              <p className={`text-xl font-bold mt-1 ${currentRatio >= 2 ? 'text-green-600' : currentRatio >= 1 ? 'text-orange-600' : 'text-red-600'}`}>
                {currentRatio.toFixed(2)}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <h4 className="text-sm font-semibold text-gray-700 mb-3">Debt Maturity Schedule</h4>
            <div className="space-y-3">
              {interestBearingDebt.map((debt) => (
                <div key={debt.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${debt.category === 'current' ? 'bg-orange-100' : 'bg-blue-100'}`}>
                      {debt.category === 'current' ? (
                        <AlertTriangle className={`w-4 h-4 text-orange-600`} />
                      ) : (
                        <Calendar className={`w-4 h-4 text-blue-600`} />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{debt.name}</p>
                      <p className="text-xs text-gray-500">Due: {debt.dueDate}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-gray-900">{formatCurrency(debt.amount)}</p>
                    <p className="text-xs text-gray-500">{debt.interestRate}% interest</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Liability Categories Detail */}
      {viewMode === 'detail' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Current Liabilities */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100 bg-orange-50">
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5 text-orange-600" />
                <h3 className="text-lg font-semibold text-orange-800">Current Liabilities</h3>
              </div>
              <p className="text-sm text-orange-600 mt-1">{formatCurrency(totals.totalCurrentLiabilities)}</p>
            </div>
            <div className="divide-y divide-gray-100">
              {currentLiabilities.map((liability) => (
                <div key={liability.id} className="p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{liability.name}</p>
                      {liability.dueDate && (
                        <p className="text-xs text-gray-500 mt-0.5">Due: {liability.dueDate}</p>
                      )}
                      {liability.interestRate !== undefined && (
                        <p className="text-xs text-blue-600 mt-0.5">{liability.interestRate}% interest</p>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-gray-900">{formatCurrency(liability.amount)}</p>
                      <div className="flex items-center justify-end mt-1">
                        {liability.changePercent > 0 ? (
                          <TrendingUp className="w-3 h-3 text-red-500 mr-1" />
                        ) : liability.changePercent < 0 ? (
                          <TrendingDown className="w-3 h-3 text-green-500 mr-1" />
                        ) : null}
                        <span className={`text-xs ${liability.changePercent <= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {liability.changePercent >= 0 ? '+' : ''}{liability.changePercent.toFixed(1)}%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Long-term Liabilities */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100 bg-blue-50">
              <div className="flex items-center space-x-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                <h3 className="text-lg font-semibold text-blue-800">Long-term Liabilities</h3>
              </div>
              <p className="text-sm text-blue-600 mt-1">{formatCurrency(totals.totalLongTermLiabilities)}</p>
            </div>
            <div className="divide-y divide-gray-100">
              {longTermLiabilities.map((liability) => (
                <div key={liability.id} className="p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{liability.name}</p>
                      {liability.dueDate && (
                        <p className="text-xs text-gray-500 mt-0.5">Due: {liability.dueDate}</p>
                      )}
                      {liability.interestRate !== undefined && (
                        <p className="text-xs text-blue-600 mt-0.5">{liability.interestRate}% interest</p>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-gray-900">{formatCurrency(liability.amount)}</p>
                      <div className="flex items-center justify-end mt-1">
                        {liability.changePercent > 0 ? (
                          <TrendingUp className="w-3 h-3 text-red-500 mr-1" />
                        ) : liability.changePercent < 0 ? (
                          <TrendingDown className="w-3 h-3 text-green-500 mr-1" />
                        ) : null}
                        <span className={`text-xs ${liability.changePercent <= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {liability.changePercent >= 0 ? '+' : ''}{liability.changePercent.toFixed(1)}%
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
          title="Liability Details"
          subtitle="All liabilities with period-over-period changes"
          columns={[
            {
              key: 'category',
              header: 'Type',
              render: (item) => (
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  item.category === 'current'
                    ? 'bg-orange-100 text-orange-800'
                    : 'bg-blue-100 text-blue-800'
                }`}>
                  {item.category === 'current' ? 'Current' : 'Long-term'}
                </span>
              ),
            },
            { key: 'name', header: 'Liability' },
            {
              key: 'amount',
              header: 'Amount',
              align: 'right',
              render: (item) => <span className="font-semibold">{formatCurrency(item.amount)}</span>,
            },
            {
              key: 'dueDate',
              header: 'Due Date',
              align: 'center',
              render: (item) => item.dueDate ? (
                <span className="text-gray-600">{item.dueDate}</span>
              ) : (
                <span className="text-gray-400">-</span>
              ),
            },
            {
              key: 'interestRate',
              header: 'Interest',
              align: 'center',
              render: (item) => item.interestRate !== undefined ? (
                <span className="text-blue-600">{item.interestRate}%</span>
              ) : (
                <span className="text-gray-400">-</span>
              ),
            },
            {
              key: 'changePercent',
              header: 'Change',
              align: 'right',
              render: (item) => <VarianceIndicator value={-item.changePercent} />,
            },
          ]}
          data={liabilitiesData}
        />
      )}
    </div>
  );
};
