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
} from 'recharts';
import { ChartCard, DataTable, VarianceIndicator } from '../components';
import { plLineItems, plSummaryData, getPLChartData } from '../data/mockData';
import { DollarSign, TrendingUp, Percent, AlertCircle } from 'lucide-react';
import { PLLineItem } from '../types';

type ViewMode = 'summary' | 'detail' | 'variance';

export const PLPage: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('summary');
  const chartData = getPLChartData();

  const formatCurrency = (value: number) => {
    if (Math.abs(value) >= 1000000) {
      return `$${(value / 1000000).toFixed(2)}M`;
    } else if (Math.abs(value) >= 1000) {
      return `$${(value / 1000).toFixed(0)}K`;
    }
    return `$${value.toLocaleString()}`;
  };

  // Current month (December) summary
  const currentMonth = plSummaryData[plSummaryData.length - 1];
  const previousMonth = plSummaryData[plSummaryData.length - 2];

  const revenueChange = ((currentMonth.revenue - previousMonth.revenue) / previousMonth.revenue) * 100;
  const netIncomeChange = ((currentMonth.netIncome - previousMonth.netIncome) / previousMonth.netIncome) * 100;
  const grossMargin = (currentMonth.grossProfit / currentMonth.revenue) * 100;
  const operatingMargin = (currentMonth.operatingIncome / currentMonth.revenue) * 100;

  // Group line items by category
  const revenueItems = plLineItems.filter((item) => item.category === 'revenue');
  const cogsItems = plLineItems.filter((item) => item.category === 'cogs');
  const opexItems = plLineItems.filter((item) => item.category === 'operating_expense');
  const otherItems = plLineItems.filter((item) => item.category === 'other_income' || item.category === 'other_expense');

  const totalRevenue = revenueItems.reduce((sum, item) => sum + item.actual, 0);
  const totalCOGS = cogsItems.reduce((sum, item) => sum + item.actual, 0);
  const totalOpex = opexItems.reduce((sum, item) => sum + item.actual, 0);

  // Prepare variance data for waterfall
  const varianceData = [
    { name: 'Budget Rev', value: currentMonth.budgetRevenue, fill: '#94a3b8' },
    { name: 'Rev Var', value: currentMonth.revenue - currentMonth.budgetRevenue, fill: currentMonth.revenue >= currentMonth.budgetRevenue ? '#10b981' : '#ef4444' },
    { name: 'Actual Rev', value: currentMonth.revenue, fill: '#3b82f6' },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Profit & Loss Statement</h1>
          <p className="text-gray-500 mt-1">Revenue, expenses, and profitability analysis</p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-2">
          {(['summary', 'detail', 'variance'] as ViewMode[]).map((mode) => (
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
              <p className="text-sm text-gray-500">Revenue (Dec)</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(currentMonth.revenue)}</p>
              <div className="flex items-center mt-1">
                <span className={`text-sm ${revenueChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {revenueChange >= 0 ? '+' : ''}{revenueChange.toFixed(1)}%
                </span>
                <span className="text-sm text-gray-400 ml-1">vs prev</span>
              </div>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <DollarSign className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Net Income (Dec)</p>
              <p className={`text-2xl font-bold ${currentMonth.netIncome >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {formatCurrency(currentMonth.netIncome)}
              </p>
              <div className="flex items-center mt-1">
                <span className={`text-sm ${netIncomeChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {netIncomeChange >= 0 ? '+' : ''}{netIncomeChange.toFixed(1)}%
                </span>
                <span className="text-sm text-gray-400 ml-1">vs prev</span>
              </div>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Gross Margin</p>
              <p className="text-2xl font-bold text-gray-900">{grossMargin.toFixed(1)}%</p>
              <p className="text-sm text-gray-400 mt-1">Gross Profit / Revenue</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <Percent className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Operating Margin</p>
              <p className="text-2xl font-bold text-gray-900">{operatingMargin.toFixed(1)}%</p>
              <p className="text-sm text-gray-400 mt-1">Operating Income / Revenue</p>
            </div>
            <div className="p-3 bg-amber-100 rounded-lg">
              <AlertCircle className="w-6 h-6 text-amber-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      {viewMode === 'summary' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartCard
            title="Revenue & Net Income Trend"
            subtitle="Monthly performance over 12 months"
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
                    dataKey="Revenue"
                    fill="#dbeafe"
                    stroke="#3b82f6"
                    strokeWidth={2}
                  />
                  <Bar dataKey="Gross Profit" fill="#a855f7" radius={[4, 4, 0, 0]} />
                  <Line
                    type="monotone"
                    dataKey="Net Income"
                    stroke="#10b981"
                    strokeWidth={3}
                    dot={{ fill: '#10b981' }}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </div>
      )}

      {viewMode === 'variance' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartCard
            title="Actual vs Budget"
            subtitle="Revenue and Net Income comparison"
            className="lg:col-span-2"
          >
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis tickFormatter={(value) => formatCurrency(value)} tick={{ fontSize: 12 }} />
                  <Tooltip
                    formatter={(value: number) => formatCurrency(value)}
                    contentStyle={{
                      backgroundColor: '#fff',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                    }}
                  />
                  <Legend />
                  <Bar dataKey="Revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Budget Revenue" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </div>
      )}

      {viewMode === 'detail' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartCard title="Profitability Waterfall" subtitle="From Revenue to Net Income">
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={[
                    { name: 'Revenue', value: currentMonth.revenue },
                    { name: 'COGS', value: -currentMonth.cogs },
                    { name: 'Gross Profit', value: currentMonth.grossProfit },
                    { name: 'OpEx', value: -currentMonth.operatingExpenses },
                    { name: 'Op Income', value: currentMonth.operatingIncome },
                    { name: 'Other', value: currentMonth.otherIncome - currentMonth.otherExpense },
                    { name: 'Net Income', value: currentMonth.netIncome },
                  ]}
                  margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                  <YAxis tickFormatter={(value) => formatCurrency(value)} tick={{ fontSize: 10 }} />
                  <Tooltip
                    formatter={(value: number) => formatCurrency(value)}
                    contentStyle={{
                      backgroundColor: '#fff',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                    }}
                  />
                  <Bar
                    dataKey="value"
                    radius={[4, 4, 0, 0]}
                    fill="#3b82f6"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>

          <ChartCard title="Margin Trends" subtitle="Gross and Operating margins">
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={plSummaryData.map((item) => ({
                    name: item.month,
                    'Gross Margin': ((item.grossProfit / item.revenue) * 100).toFixed(1),
                    'Operating Margin': ((item.operatingIncome / item.revenue) * 100).toFixed(1),
                    'Net Margin': ((item.netIncome / item.revenue) * 100).toFixed(1),
                  }))}
                  margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis tickFormatter={(value) => `${value}%`} tick={{ fontSize: 12 }} />
                  <Tooltip
                    formatter={(value: number) => `${value}%`}
                    contentStyle={{
                      backgroundColor: '#fff',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                    }}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="Gross Margin" stroke="#a855f7" strokeWidth={2} dot={{ fill: '#a855f7' }} />
                  <Line type="monotone" dataKey="Operating Margin" stroke="#f59e0b" strokeWidth={2} dot={{ fill: '#f59e0b' }} />
                  <Line type="monotone" dataKey="Net Margin" stroke="#10b981" strokeWidth={2} dot={{ fill: '#10b981' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </div>
      )}

      {/* P&L Statement Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900">Income Statement Detail</h3>
          <p className="text-sm text-gray-500">Current month breakdown with budget comparison</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Account</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500 uppercase">Actual</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500 uppercase">Budget</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500 uppercase">Variance</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500 uppercase">Var %</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {/* Revenue Section */}
              <tr className="bg-blue-50">
                <td colSpan={5} className="px-4 py-2 text-sm font-semibold text-blue-800">Revenue</td>
              </tr>
              {revenueItems.map((item, idx) => (
                <tr key={idx} className="hover:bg-gray-50">
                  <td className="px-4 py-2 text-sm text-gray-900 pl-8">{item.name}</td>
                  <td className="px-4 py-2 text-sm text-right text-gray-900">{formatCurrency(item.actual)}</td>
                  <td className="px-4 py-2 text-sm text-right text-gray-500">{formatCurrency(item.budget)}</td>
                  <td className={`px-4 py-2 text-sm text-right ${item.variance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {formatCurrency(item.variance)}
                  </td>
                  <td className="px-4 py-2 text-right">
                    <VarianceIndicator value={item.variancePercent} />
                  </td>
                </tr>
              ))}
              <tr className="bg-gray-50 font-semibold">
                <td className="px-4 py-2 text-sm text-gray-900">Total Revenue</td>
                <td className="px-4 py-2 text-sm text-right text-gray-900">{formatCurrency(totalRevenue)}</td>
                <td className="px-4 py-2 text-sm text-right text-gray-500">{formatCurrency(revenueItems.reduce((s, i) => s + i.budget, 0))}</td>
                <td className="px-4 py-2 text-sm text-right text-green-600">{formatCurrency(revenueItems.reduce((s, i) => s + i.variance, 0))}</td>
                <td className="px-4 py-2"></td>
              </tr>

              {/* COGS Section */}
              <tr className="bg-orange-50">
                <td colSpan={5} className="px-4 py-2 text-sm font-semibold text-orange-800">Cost of Goods Sold</td>
              </tr>
              {cogsItems.map((item, idx) => (
                <tr key={idx} className="hover:bg-gray-50">
                  <td className="px-4 py-2 text-sm text-gray-900 pl-8">{item.name}</td>
                  <td className="px-4 py-2 text-sm text-right text-gray-900">({formatCurrency(item.actual)})</td>
                  <td className="px-4 py-2 text-sm text-right text-gray-500">({formatCurrency(item.budget)})</td>
                  <td className={`px-4 py-2 text-sm text-right ${item.variance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {formatCurrency(item.variance)}
                  </td>
                  <td className="px-4 py-2 text-right">
                    <VarianceIndicator value={item.variancePercent} />
                  </td>
                </tr>
              ))}
              <tr className="bg-gray-50 font-semibold">
                <td className="px-4 py-2 text-sm text-gray-900">Total COGS</td>
                <td className="px-4 py-2 text-sm text-right text-gray-900">({formatCurrency(totalCOGS)})</td>
                <td className="px-4 py-2 text-sm text-right text-gray-500">({formatCurrency(cogsItems.reduce((s, i) => s + i.budget, 0))})</td>
                <td className="px-4 py-2"></td>
                <td className="px-4 py-2"></td>
              </tr>

              {/* Gross Profit */}
              <tr className="bg-green-100 font-bold">
                <td className="px-4 py-3 text-sm text-green-800">Gross Profit</td>
                <td className="px-4 py-3 text-sm text-right text-green-800">{formatCurrency(totalRevenue - totalCOGS)}</td>
                <td colSpan={3}></td>
              </tr>

              {/* Operating Expenses */}
              <tr className="bg-red-50">
                <td colSpan={5} className="px-4 py-2 text-sm font-semibold text-red-800">Operating Expenses</td>
              </tr>
              {opexItems.slice(0, 5).map((item, idx) => (
                <tr key={idx} className="hover:bg-gray-50">
                  <td className="px-4 py-2 text-sm text-gray-900 pl-8">{item.name}</td>
                  <td className="px-4 py-2 text-sm text-right text-gray-900">({formatCurrency(item.actual)})</td>
                  <td className="px-4 py-2 text-sm text-right text-gray-500">({formatCurrency(item.budget)})</td>
                  <td className={`px-4 py-2 text-sm text-right ${item.variance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {formatCurrency(item.variance)}
                  </td>
                  <td className="px-4 py-2 text-right">
                    <VarianceIndicator value={item.variancePercent} />
                  </td>
                </tr>
              ))}
              <tr className="bg-gray-50 font-semibold">
                <td className="px-4 py-2 text-sm text-gray-900">Total Operating Expenses</td>
                <td className="px-4 py-2 text-sm text-right text-gray-900">({formatCurrency(totalOpex)})</td>
                <td colSpan={3}></td>
              </tr>

              {/* Net Income */}
              <tr className="bg-primary-100 font-bold">
                <td className="px-4 py-3 text-sm text-primary-800">Net Income</td>
                <td className="px-4 py-3 text-sm text-right text-primary-800">{formatCurrency(currentMonth.netIncome)}</td>
                <td className="px-4 py-3 text-sm text-right text-gray-600">{formatCurrency(currentMonth.budgetNetIncome)}</td>
                <td className={`px-4 py-3 text-sm text-right ${currentMonth.netIncome >= currentMonth.budgetNetIncome ? 'text-green-600' : 'text-red-600'}`}>
                  {formatCurrency(currentMonth.netIncome - currentMonth.budgetNetIncome)}
                </td>
                <td className="px-4 py-3 text-right">
                  <VarianceIndicator value={((currentMonth.netIncome - currentMonth.budgetNetIncome) / currentMonth.budgetNetIncome) * 100} />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
