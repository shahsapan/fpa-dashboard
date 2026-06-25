// Financial data types for the FP&A Dashboard

export interface CashFlowItem {
  month: string;
  operatingInflow: number;
  operatingOutflow: number;
  investingInflow: number;
  investingOutflow: number;
  financingInflow: number;
  financingOutflow: number;
  netCashFlow: number;
  endingBalance: number;
}

export interface PLLineItem {
  category: 'revenue' | 'cogs' | 'operating_expense' | 'other_income' | 'other_expense';
  subcategory: string;
  name: string;
  actual: number;
  budget: number;
  variance: number;
  variancePercent: number;
}

export interface PLSummary {
  month: string;
  revenue: number;
  cogs: number;
  grossProfit: number;
  operatingExpenses: number;
  operatingIncome: number;
  otherIncome: number;
  otherExpense: number;
  netIncome: number;
  budgetRevenue: number;
  budgetNetIncome: number;
}

export interface Asset {
  id: string;
  category: 'current' | 'fixed' | 'intangible';
  name: string;
  value: number;
  previousValue: number;
  changePercent: number;
  description?: string;
}

export interface Liability {
  id: string;
  category: 'current' | 'long_term';
  name: string;
  amount: number;
  previousAmount: number;
  changePercent: number;
  dueDate?: string;
  interestRate?: number;
}

export interface KPIMetric {
  label: string;
  value: number;
  previousValue: number;
  format: 'currency' | 'percentage' | 'ratio' | 'number';
  trend: 'up' | 'down' | 'neutral';
  isPositiveTrendGood: boolean;
}

export interface ChartDataPoint {
  name: string;
  [key: string]: string | number;
}

export type ViewType = 'dashboard' | 'cashflow' | 'pnl' | 'assets' | 'liabilities';
