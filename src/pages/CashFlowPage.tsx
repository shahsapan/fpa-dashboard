import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ComposedChart,
  Area,
  ReferenceLine,
} from 'recharts';
import { ChartCard, DataTable, VarianceIndicator } from '../components';
import { cashFlowData, getCashFlowChartData } from '../data/mockData';
import { ArrowUpRight, ArrowDownRight, DollarSign, TrendingUp } from 'lucide-react';

type ViewMode = 'waterfall' | 'trend' | 'breakdown';

export const CashFlowPage: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('waterfall');
  const chartData = getCashFlowChartData();

  const formatCurrency = (value: number) => {
    if (Math.abs(value) >= 1000000) {
      return `$${(value / 1000000).toFixed(1)}M`;
    } else if (Math.abs(value) >= 1000) {
      return `$${(value / 1000).toFixed(0)}K`;
    }
    return `$${value.toLocaleString()}`;
  };

  const totalInflows = cashFlowData.reduce(
    (sum, m) => sum + m.operatingInflow + m.investingInflow + m.financingInflow,
    0
  );
  const totalOutflows = cashFlowData.reduce(
    (sum, m) => sum + m.operatingOutflow + m.investingOutflow + m.financingOutflow,
    0
  );
  const netChange = totalInflows - totalOutflows;
  const currentBalance = cashFlowData[cashFlowData.length - 1].endingBalance;

  // Prepare stacked bar data
  const stackedData = cashFlowData.map((item) => ({
    name: item.month,
    'Operating': item.operatingInflow - item.operatingOutflow,
    'Investing': item.investingInflow - item.investingOutflow,
    'Financing': item.financingInflow - item.financingOutflow,
    'Net': item.netCashFlow,
  }));

  // Prepare inflow/outflow comparison data
  const inflowOutflowData = cashFlowData.map((item) => ({
    name: item.month,
    Inflows: item.operatingInflow + item.investingInflow + item.financingInflow,
    Outflows: -(item.operatingOutflow + item.investingOutflow + item.financingOutflow),
  }));

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Monthly Cash Flow</h1>
          <p className="text-gray-500 mt-1">Track cash inflows and outflows across all activities</p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-2">
          {(['waterfall', 'trend', 'breakdown'] as ViewMode[]).map((mode) => (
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
              <p className="text-sm text-gray-500">Current Balance</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(currentBalance)}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <DollarSign className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Inflows (YTD)</p>
              <p className="text-2xl font-bold text-green-600">{formatCurrency(totalInflows)}</p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <ArrowUpRight className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Outflows (YTD)</p>
              <p className="text-2xl font-bold text-red-600">{formatCurrency(totalOutflows)}</p>
            </div>
            <div className="p-3 bg-red-100 rounded-lg">
              <ArrowDownRight className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Net Cash Change (YTD)</p>
              <p className={`text-2xl font-bold ${netChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {formatCurrency(netChange)}
              </p>
            </div>
            <div className={`p-3 rounded-lg ${netChange >= 0 ? 'bg-green-100' : 'bg-red-100'}`}>
              <TrendingUp className={`w-6 h-6 ${netChange >= 0 ? 'text-green-600' : 'text-red-600'}`} />
            </div>
          </div>
        </div>
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {viewMode === 'waterfall' && (
          <>
            <ChartCard
              title="Cash Flow by Activity"
              subtitle="Operating, Investing, and Financing activities"
              className="lg:col-span-2"
            >
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={stackedData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                    <YAxis
                      tickFormatter={(value) => formatCurrency(value)}
                      tick={{ fontSize: 12 }}
                    />
                    <Tooltip
                      formatter={(value: number) => formatCurrency(value)}
                      contentStyle={{
                        backgroundColor: '#fff',
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                      }}
                    />
                    <Legend />
                    <ReferenceLine y={0} stroke="#374151" strokeWidth={1} />
                    <Bar dataKey="Operating" fill="#3b82f6" stackId="stack" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="Investing" fill="#f59e0b" stackId="stack" />
                    <Bar dataKey="Financing" fill="#8b5cf6" stackId="stack" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </ChartCard>
          </>
        )}

        {viewMode === 'trend' && (
          <>
            <ChartCard
              title="Cash Balance Trend"
              subtitle="End of month cash position"
              className="lg:col-span-2"
            >
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                    <YAxis
                      tickFormatter={(value) => formatCurrency(value)}
                      tick={{ fontSize: 12 }}
                    />
                    <Tooltip
                      formatter={(value: number) => formatCurrency(value)}
                      contentStyle={{
                        backgroundColor: '#fff',
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                      }}
                    />
                    <Legend />
                    <Area
                      type="monotone"
                      dataKey="Cash Balance"
                      fill="#dbeafe"
                      stroke="#3b82f6"
                      strokeWidth={2}
                    />
                    <Bar dataKey="Net Cash Flow" fill="#10b981" radius={[4, 4, 0, 0]} />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </ChartCard>
          </>
        )}

        {viewMode === 'breakdown' && (
          <>
            <ChartCard title="Cash Inflows vs Outflows" subtitle="Monthly comparison">
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={inflowOutflowData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                    <YAxis tickFormatter={(value) => formatCurrency(Math.abs(value))} tick={{ fontSize: 12 }} />
                    <Tooltip
                      formatter={(value: number) => formatCurrency(Math.abs(value))}
                      contentStyle={{
                        backgroundColor: '#fff',
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                      }}
                    />
                    <Legend />
                    <ReferenceLine y={0} stroke="#374151" />
                    <Bar dataKey="Inflows" fill="#10b981" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="Outflows" fill="#ef4444" radius={[0, 0, 4, 4]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </ChartCard>

            <ChartCard title="Net Cash Flow Trend" subtitle="Monthly net change">
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={cashFlowData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis tickFormatter={(value) => formatCurrency(value)} tick={{ fontSize: 12 }} />
                    <Tooltip
                      formatter={(value: number) => formatCurrency(value)}
                      contentStyle={{
                        backgroundColor: '#fff',
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="netCashFlow"
                      stroke="#6366f1"
                      strokeWidth={3}
                      dot={{ fill: '#6366f1', strokeWidth: 2 }}
                      name="Net Cash Flow"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </ChartCard>
          </>
        )}
      </div>

      {/* Detailed Data Table */}
      <DataTable
        title="Monthly Cash Flow Detail"
        subtitle="Breakdown by activity type"
        columns={[
          { key: 'month', header: 'Month' },
          {
            key: 'operatingInflow',
            header: 'Operating In',
            align: 'right',
            render: (item) => <span className="text-green-600">{formatCurrency(item.operatingInflow)}</span>,
          },
          {
            key: 'operatingOutflow',
            header: 'Operating Out',
            align: 'right',
            render: (item) => <span className="text-red-600">({formatCurrency(item.operatingOutflow)})</span>,
          },
          {
            key: 'investing',
            header: 'Investing Net',
            align: 'right',
            render: (item) => {
              const net = item.investingInflow - item.investingOutflow;
              return (
                <span className={net >= 0 ? 'text-green-600' : 'text-red-600'}>
                  {formatCurrency(net)}
                </span>
              );
            },
          },
          {
            key: 'financing',
            header: 'Financing Net',
            align: 'right',
            render: (item) => {
              const net = item.financingInflow - item.financingOutflow;
              return (
                <span className={net >= 0 ? 'text-green-600' : 'text-red-600'}>
                  {formatCurrency(net)}
                </span>
              );
            },
          },
          {
            key: 'netCashFlow',
            header: 'Net Change',
            align: 'right',
            render: (item) => (
              <span className={`font-semibold ${item.netCashFlow >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {formatCurrency(item.netCashFlow)}
              </span>
            ),
          },
          {
            key: 'endingBalance',
            header: 'Ending Balance',
            align: 'right',
            render: (item) => (
              <span className="font-semibold text-gray-900">{formatCurrency(item.endingBalance)}</span>
            ),
          },
        ]}
        data={cashFlowData}
      />
    </div>
  );
};
