import React from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ComposedChart,
  Area,
} from 'recharts';
import { KPIGrid, ChartCard } from '../components';
import {
  kpiMetrics,
  cashFlowData,
  plSummaryData,
  calculateTotals,
  getAssetBreakdownData,
  getLiabilityBreakdownData,
} from '../data/mockData';
import {
  ArrowRight,
  TrendingUp,
  TrendingDown,
  DollarSign,
  BarChart3,
  Building2,
  CreditCard,
} from 'lucide-react';

const COLORS = ['#3b82f6', '#10b981', '#a855f7', '#f59e0b', '#ef4444'];

export const DashboardPage: React.FC = () => {
  const totals = calculateTotals();
  const assetBreakdown = getAssetBreakdownData();
  const liabilityBreakdown = getLiabilityBreakdownData();

  const formatCurrency = (value: number) => {
    if (Math.abs(value) >= 1000000) {
      return `$${(value / 1000000).toFixed(1)}M`;
    } else if (Math.abs(value) >= 1000) {
      return `$${(value / 1000).toFixed(0)}K`;
    }
    return `$${value.toLocaleString()}`;
  };

  // Prepare mini chart data
  const cashTrendData = cashFlowData.slice(-6).map((item) => ({
    name: item.month,
    value: item.endingBalance,
  }));

  const revenueTrendData = plSummaryData.slice(-6).map((item) => ({
    name: item.month,
    revenue: item.revenue,
    netIncome: item.netIncome,
  }));

  // Calculate YTD totals
  const ytdRevenue = plSummaryData.reduce((sum, m) => sum + m.revenue, 0);
  const ytdNetIncome = plSummaryData.reduce((sum, m) => sum + m.netIncome, 0);
  const ytdCashFlow = cashFlowData.reduce((sum, m) => sum + m.netCashFlow, 0);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Executive Dashboard</h1>
          <p className="text-gray-500 mt-1">Financial overview for December 2024</p>
        </div>
        <div className="mt-4 sm:mt-0 flex items-center space-x-3">
          <select className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-600 focus:outline-none focus:ring-2 focus:ring-primary-500">
            <option>December 2024</option>
            <option>November 2024</option>
            <option>October 2024</option>
            <option>Q4 2024</option>
            <option>YTD 2024</option>
          </select>
        </div>
      </div>

      {/* KPI Cards */}
      <KPIGrid metrics={kpiMetrics.slice(0, 4)} />

      {/* Quick Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-5 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm font-medium">YTD Revenue</p>
              <p className="text-3xl font-bold mt-1">{formatCurrency(ytdRevenue)}</p>
              <p className="text-blue-200 text-sm mt-2">12 months trailing</p>
            </div>
            <div className="p-3 bg-white/20 rounded-lg">
              <DollarSign className="w-8 h-8" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-5 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm font-medium">YTD Net Income</p>
              <p className="text-3xl font-bold mt-1">{formatCurrency(ytdNetIncome)}</p>
              <p className="text-green-200 text-sm mt-2">{((ytdNetIncome / ytdRevenue) * 100).toFixed(1)}% margin</p>
            </div>
            <div className="p-3 bg-white/20 rounded-lg">
              <TrendingUp className="w-8 h-8" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-5 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm font-medium">YTD Cash Flow</p>
              <p className="text-3xl font-bold mt-1">{formatCurrency(ytdCashFlow)}</p>
              <p className="text-purple-200 text-sm mt-2">Net change from operations</p>
            </div>
            <div className="p-3 bg-white/20 rounded-lg">
              <BarChart3 className="w-8 h-8" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue & Net Income Trend */}
        <ChartCard
          title="Revenue & Profitability"
          subtitle="Last 6 months trend"
          actions={
            <Link
              to="/pnl"
              className="text-sm text-primary-500 hover:text-primary-600 flex items-center"
            >
              View P&L <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          }
        >
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={revenueTrendData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tickFormatter={(value) => formatCurrency(value)} tick={{ fontSize: 10 }} />
                <Tooltip
                  formatter={(value: number) => formatCurrency(value)}
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  name="Revenue"
                  fill="#dbeafe"
                  stroke="#3b82f6"
                  strokeWidth={2}
                />
                <Bar dataKey="netIncome" name="Net Income" fill="#10b981" radius={[4, 4, 0, 0]} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        {/* Cash Flow Trend */}
        <ChartCard
          title="Cash Position"
          subtitle="End of month balance"
          actions={
            <Link
              to="/cashflow"
              className="text-sm text-primary-500 hover:text-primary-600 flex items-center"
            >
              View Cash Flow <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          }
        >
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={cashFlowData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tickFormatter={(value) => formatCurrency(value)} tick={{ fontSize: 10 }} />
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
                  dataKey="endingBalance"
                  name="Cash Balance"
                  stroke="#6366f1"
                  strokeWidth={3}
                  dot={{ fill: '#6366f1', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6 }}
                />
                <Line
                  type="monotone"
                  dataKey="netCashFlow"
                  name="Net Cash Flow"
                  stroke="#10b981"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>

      {/* Balance Sheet Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Assets Breakdown */}
        <ChartCard
          title="Assets"
          subtitle={`Total: ${formatCurrency(totals.totalAssets)}`}
          actions={
            <Link
              to="/assets"
              className="text-sm text-primary-500 hover:text-primary-600 flex items-center"
            >
              Details <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          }
        >
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={assetBreakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={70}
                  fill="#8884d8"
                  paddingAngle={2}
                  dataKey="value"
                >
                  {assetBreakdown.map((entry, index) => (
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
          <div className="mt-2 space-y-2">
            {assetBreakdown.map((item, index) => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center">
                  <div
                    className="w-3 h-3 rounded-full mr-2"
                    style={{ backgroundColor: COLORS[index] }}
                  />
                  <span className="text-gray-600">{item.name}</span>
                </div>
                <span className="font-medium text-gray-900">{formatCurrency(item.value)}</span>
              </div>
            ))}
          </div>
        </ChartCard>

        {/* Liabilities Breakdown */}
        <ChartCard
          title="Liabilities & Equity"
          subtitle={`Total: ${formatCurrency(totals.totalAssets)}`}
          actions={
            <Link
              to="/liabilities"
              className="text-sm text-primary-500 hover:text-primary-600 flex items-center"
            >
              Details <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          }
        >
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={liabilityBreakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={70}
                  fill="#8884d8"
                  paddingAngle={2}
                  dataKey="value"
                >
                  {liabilityBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[(index + 2) % COLORS.length]} />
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
          <div className="mt-2 space-y-2">
            {liabilityBreakdown.map((item, index) => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center">
                  <div
                    className="w-3 h-3 rounded-full mr-2"
                    style={{ backgroundColor: COLORS[(index + 2) % COLORS.length] }}
                  />
                  <span className="text-gray-600">{item.name}</span>
                </div>
                <span className="font-medium text-gray-900">{formatCurrency(item.value)}</span>
              </div>
            ))}
          </div>
        </ChartCard>

        {/* Key Ratios */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Key Ratios</h3>
          </div>
          <div className="space-y-4">
            {kpiMetrics.slice(4).map((metric, index) => (
              <div key={index} className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">{metric.label}</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-lg font-bold text-gray-900">
                      {metric.format === 'percentage' ? `${metric.value.toFixed(1)}%` : metric.value.toFixed(2)}
                    </span>
                    {metric.trend === 'up' ? (
                      <TrendingUp className={`w-4 h-4 ${metric.isPositiveTrendGood ? 'text-green-500' : 'text-red-500'}`} />
                    ) : metric.trend === 'down' ? (
                      <TrendingDown className={`w-4 h-4 ${!metric.isPositiveTrendGood ? 'text-green-500' : 'text-red-500'}`} />
                    ) : null}
                  </div>
                </div>
                <div className="mt-2 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      metric.label.includes('Debt') ? 'bg-orange-500' : 'bg-green-500'
                    }`}
                    style={{
                      width: `${Math.min((metric.value / (metric.format === 'percentage' ? 100 : 3)) * 100, 100)}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Link
          to="/cashflow"
          className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 hover:shadow-md hover:border-primary-200 transition-all group"
        >
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors">
              <BarChart3 className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">Cash Flow</p>
              <p className="text-xs text-gray-500">View details</p>
            </div>
          </div>
        </Link>

        <Link
          to="/pnl"
          className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 hover:shadow-md hover:border-primary-200 transition-all group"
        >
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-100 rounded-lg group-hover:bg-green-200 transition-colors">
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">P&L Statement</p>
              <p className="text-xs text-gray-500">View details</p>
            </div>
          </div>
        </Link>

        <Link
          to="/assets"
          className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 hover:shadow-md hover:border-primary-200 transition-all group"
        >
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-purple-100 rounded-lg group-hover:bg-purple-200 transition-colors">
              <Building2 className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">Assets</p>
              <p className="text-xs text-gray-500">View details</p>
            </div>
          </div>
        </Link>

        <Link
          to="/liabilities"
          className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 hover:shadow-md hover:border-primary-200 transition-all group"
        >
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-red-100 rounded-lg group-hover:bg-red-200 transition-colors">
              <CreditCard className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">Liabilities</p>
              <p className="text-xs text-gray-500">View details</p>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
};
