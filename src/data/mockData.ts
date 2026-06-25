import { CashFlowItem, PLLineItem, PLSummary, Asset, Liability, KPIMetric } from '../types';

// Monthly Cash Flow Data (Last 12 months)
export const cashFlowData: CashFlowItem[] = [
  { month: 'Jan', operatingInflow: 850000, operatingOutflow: 620000, investingInflow: 0, investingOutflow: 45000, financingInflow: 100000, financingOutflow: 25000, netCashFlow: 260000, endingBalance: 1260000 },
  { month: 'Feb', operatingInflow: 920000, operatingOutflow: 680000, investingInflow: 15000, investingOutflow: 30000, financingInflow: 0, financingOutflow: 25000, netCashFlow: 200000, endingBalance: 1460000 },
  { month: 'Mar', operatingInflow: 1100000, operatingOutflow: 750000, investingInflow: 0, investingOutflow: 120000, financingInflow: 0, financingOutflow: 25000, netCashFlow: 205000, endingBalance: 1665000 },
  { month: 'Apr', operatingInflow: 980000, operatingOutflow: 710000, investingInflow: 25000, investingOutflow: 35000, financingInflow: 0, financingOutflow: 75000, netCashFlow: 185000, endingBalance: 1850000 },
  { month: 'May', operatingInflow: 1050000, operatingOutflow: 720000, investingInflow: 0, investingOutflow: 80000, financingInflow: 200000, financingOutflow: 25000, netCashFlow: 425000, endingBalance: 2275000 },
  { month: 'Jun', operatingInflow: 1200000, operatingOutflow: 800000, investingInflow: 50000, investingOutflow: 150000, financingInflow: 0, financingOutflow: 50000, netCashFlow: 250000, endingBalance: 2525000 },
  { month: 'Jul', operatingInflow: 1150000, operatingOutflow: 780000, investingInflow: 0, investingOutflow: 40000, financingInflow: 0, financingOutflow: 25000, netCashFlow: 305000, endingBalance: 2830000 },
  { month: 'Aug', operatingInflow: 1080000, operatingOutflow: 750000, investingInflow: 30000, investingOutflow: 60000, financingInflow: 0, financingOutflow: 25000, netCashFlow: 275000, endingBalance: 3105000 },
  { month: 'Sep', operatingInflow: 1250000, operatingOutflow: 820000, investingInflow: 0, investingOutflow: 200000, financingInflow: 150000, financingOutflow: 25000, netCashFlow: 355000, endingBalance: 3460000 },
  { month: 'Oct', operatingInflow: 1180000, operatingOutflow: 790000, investingInflow: 20000, investingOutflow: 45000, financingInflow: 0, financingOutflow: 100000, netCashFlow: 265000, endingBalance: 3725000 },
  { month: 'Nov', operatingInflow: 1320000, operatingOutflow: 850000, investingInflow: 0, investingOutflow: 75000, financingInflow: 0, financingOutflow: 25000, netCashFlow: 370000, endingBalance: 4095000 },
  { month: 'Dec', operatingInflow: 1450000, operatingOutflow: 920000, investingInflow: 100000, investingOutflow: 50000, financingInflow: 0, financingOutflow: 125000, netCashFlow: 455000, endingBalance: 4550000 },
];

// P&L Line Items (Current Month Detail)
export const plLineItems: PLLineItem[] = [
  // Revenue
  { category: 'revenue', subcategory: 'Product Revenue', name: 'Software Licenses', actual: 850000, budget: 800000, variance: 50000, variancePercent: 6.25 },
  { category: 'revenue', subcategory: 'Product Revenue', name: 'Hardware Sales', actual: 280000, budget: 300000, variance: -20000, variancePercent: -6.67 },
  { category: 'revenue', subcategory: 'Service Revenue', name: 'Professional Services', actual: 220000, budget: 200000, variance: 20000, variancePercent: 10.0 },
  { category: 'revenue', subcategory: 'Service Revenue', name: 'Maintenance & Support', actual: 180000, budget: 175000, variance: 5000, variancePercent: 2.86 },
  { category: 'revenue', subcategory: 'Other Revenue', name: 'Training & Education', actual: 45000, budget: 50000, variance: -5000, variancePercent: -10.0 },

  // COGS
  { category: 'cogs', subcategory: 'Direct Costs', name: 'Direct Materials', actual: 180000, budget: 190000, variance: 10000, variancePercent: 5.26 },
  { category: 'cogs', subcategory: 'Direct Costs', name: 'Direct Labor', actual: 220000, budget: 210000, variance: -10000, variancePercent: -4.76 },
  { category: 'cogs', subcategory: 'Direct Costs', name: 'Manufacturing Overhead', actual: 95000, budget: 100000, variance: 5000, variancePercent: 5.0 },
  { category: 'cogs', subcategory: 'Other COGS', name: 'Shipping & Handling', actual: 35000, budget: 40000, variance: 5000, variancePercent: 12.5 },

  // Operating Expenses
  { category: 'operating_expense', subcategory: 'Sales & Marketing', name: 'Advertising', actual: 85000, budget: 80000, variance: -5000, variancePercent: -6.25 },
  { category: 'operating_expense', subcategory: 'Sales & Marketing', name: 'Sales Commissions', actual: 120000, budget: 110000, variance: -10000, variancePercent: -9.09 },
  { category: 'operating_expense', subcategory: 'Sales & Marketing', name: 'Trade Shows', actual: 25000, budget: 30000, variance: 5000, variancePercent: 16.67 },
  { category: 'operating_expense', subcategory: 'Research & Development', name: 'R&D Salaries', actual: 180000, budget: 175000, variance: -5000, variancePercent: -2.86 },
  { category: 'operating_expense', subcategory: 'Research & Development', name: 'R&D Equipment', actual: 35000, budget: 40000, variance: 5000, variancePercent: 12.5 },
  { category: 'operating_expense', subcategory: 'G&A', name: 'Executive Salaries', actual: 95000, budget: 95000, variance: 0, variancePercent: 0 },
  { category: 'operating_expense', subcategory: 'G&A', name: 'Office Rent', actual: 45000, budget: 45000, variance: 0, variancePercent: 0 },
  { category: 'operating_expense', subcategory: 'G&A', name: 'Utilities', actual: 12000, budget: 14000, variance: 2000, variancePercent: 14.29 },
  { category: 'operating_expense', subcategory: 'G&A', name: 'Insurance', actual: 18000, budget: 18000, variance: 0, variancePercent: 0 },
  { category: 'operating_expense', subcategory: 'G&A', name: 'Legal & Professional', actual: 28000, budget: 25000, variance: -3000, variancePercent: -12.0 },

  // Other Income/Expense
  { category: 'other_income', subcategory: 'Other', name: 'Interest Income', actual: 15000, budget: 12000, variance: 3000, variancePercent: 25.0 },
  { category: 'other_income', subcategory: 'Other', name: 'Gain on Asset Sale', actual: 8000, budget: 0, variance: 8000, variancePercent: 100.0 },
  { category: 'other_expense', subcategory: 'Other', name: 'Interest Expense', actual: 35000, budget: 35000, variance: 0, variancePercent: 0 },
  { category: 'other_expense', subcategory: 'Other', name: 'Income Tax', actual: 85000, budget: 80000, variance: -5000, variancePercent: -6.25 },
];

// Monthly P&L Summary (Last 12 months)
export const plSummaryData: PLSummary[] = [
  { month: 'Jan', revenue: 1200000, cogs: 420000, grossProfit: 780000, operatingExpenses: 520000, operatingIncome: 260000, otherIncome: 18000, otherExpense: 95000, netIncome: 183000, budgetRevenue: 1150000, budgetNetIncome: 170000 },
  { month: 'Feb', revenue: 1280000, cogs: 448000, grossProfit: 832000, operatingExpenses: 535000, operatingIncome: 297000, otherIncome: 15000, otherExpense: 98000, netIncome: 214000, budgetRevenue: 1200000, budgetNetIncome: 190000 },
  { month: 'Mar', revenue: 1450000, cogs: 508000, grossProfit: 942000, operatingExpenses: 580000, operatingIncome: 362000, otherIncome: 22000, otherExpense: 105000, netIncome: 279000, budgetRevenue: 1350000, budgetNetIncome: 230000 },
  { month: 'Apr', revenue: 1320000, cogs: 462000, grossProfit: 858000, operatingExpenses: 545000, operatingIncome: 313000, otherIncome: 12000, otherExpense: 100000, netIncome: 225000, budgetRevenue: 1300000, budgetNetIncome: 220000 },
  { month: 'May', revenue: 1380000, cogs: 483000, grossProfit: 897000, operatingExpenses: 560000, operatingIncome: 337000, otherIncome: 20000, otherExpense: 102000, netIncome: 255000, budgetRevenue: 1400000, budgetNetIncome: 260000 },
  { month: 'Jun', revenue: 1520000, cogs: 532000, grossProfit: 988000, operatingExpenses: 600000, operatingIncome: 388000, otherIncome: 25000, otherExpense: 110000, netIncome: 303000, budgetRevenue: 1500000, budgetNetIncome: 290000 },
  { month: 'Jul', revenue: 1480000, cogs: 518000, grossProfit: 962000, operatingExpenses: 590000, operatingIncome: 372000, otherIncome: 18000, otherExpense: 108000, netIncome: 282000, budgetRevenue: 1450000, budgetNetIncome: 270000 },
  { month: 'Aug', revenue: 1420000, cogs: 497000, grossProfit: 923000, operatingExpenses: 575000, operatingIncome: 348000, otherIncome: 16000, otherExpense: 105000, netIncome: 259000, budgetRevenue: 1420000, budgetNetIncome: 255000 },
  { month: 'Sep', revenue: 1550000, cogs: 543000, grossProfit: 1007000, operatingExpenses: 615000, operatingIncome: 392000, otherIncome: 28000, otherExpense: 115000, netIncome: 305000, budgetRevenue: 1550000, budgetNetIncome: 300000 },
  { month: 'Oct', revenue: 1490000, cogs: 522000, grossProfit: 968000, operatingExpenses: 595000, operatingIncome: 373000, otherIncome: 20000, otherExpense: 110000, netIncome: 283000, budgetRevenue: 1480000, budgetNetIncome: 275000 },
  { month: 'Nov', revenue: 1620000, cogs: 567000, grossProfit: 1053000, operatingExpenses: 630000, operatingIncome: 423000, otherIncome: 24000, otherExpense: 118000, netIncome: 329000, budgetRevenue: 1600000, budgetNetIncome: 310000 },
  { month: 'Dec', revenue: 1575000, cogs: 530000, grossProfit: 1045000, operatingExpenses: 643000, operatingIncome: 402000, otherIncome: 23000, otherExpense: 120000, netIncome: 305000, budgetRevenue: 1525000, budgetNetIncome: 295000 },
];

// Assets Data
export const assetsData: Asset[] = [
  // Current Assets
  { id: 'a1', category: 'current', name: 'Cash & Cash Equivalents', value: 4550000, previousValue: 4095000, changePercent: 11.1, description: 'Bank accounts and liquid investments' },
  { id: 'a2', category: 'current', name: 'Accounts Receivable', value: 2850000, previousValue: 2680000, changePercent: 6.3, description: 'Customer invoices outstanding' },
  { id: 'a3', category: 'current', name: 'Inventory', value: 1450000, previousValue: 1520000, changePercent: -4.6, description: 'Raw materials and finished goods' },
  { id: 'a4', category: 'current', name: 'Prepaid Expenses', value: 320000, previousValue: 295000, changePercent: 8.5, description: 'Insurance, rent, and subscriptions' },
  { id: 'a5', category: 'current', name: 'Short-term Investments', value: 850000, previousValue: 750000, changePercent: 13.3, description: 'Treasury bills and CDs' },

  // Fixed Assets
  { id: 'a6', category: 'fixed', name: 'Property & Buildings', value: 5200000, previousValue: 5200000, changePercent: 0, description: 'Corporate headquarters and warehouse' },
  { id: 'a7', category: 'fixed', name: 'Machinery & Equipment', value: 2800000, previousValue: 2650000, changePercent: 5.7, description: 'Manufacturing and IT equipment' },
  { id: 'a8', category: 'fixed', name: 'Vehicles', value: 450000, previousValue: 480000, changePercent: -6.3, description: 'Company fleet' },
  { id: 'a9', category: 'fixed', name: 'Furniture & Fixtures', value: 280000, previousValue: 290000, changePercent: -3.4, description: 'Office furniture and fixtures' },
  { id: 'a10', category: 'fixed', name: 'Leasehold Improvements', value: 420000, previousValue: 400000, changePercent: 5.0, description: 'Building modifications' },

  // Intangible Assets
  { id: 'a11', category: 'intangible', name: 'Patents & Trademarks', value: 1800000, previousValue: 1650000, changePercent: 9.1, description: 'Intellectual property portfolio' },
  { id: 'a12', category: 'intangible', name: 'Software & Licenses', value: 650000, previousValue: 580000, changePercent: 12.1, description: 'Enterprise software licenses' },
  { id: 'a13', category: 'intangible', name: 'Goodwill', value: 2500000, previousValue: 2500000, changePercent: 0, description: 'Acquisition goodwill' },
];

// Liabilities Data
export const liabilitiesData: Liability[] = [
  // Current Liabilities
  { id: 'l1', category: 'current', name: 'Accounts Payable', amount: 1850000, previousAmount: 1720000, changePercent: 7.6, dueDate: '2024-02-15' },
  { id: 'l2', category: 'current', name: 'Accrued Expenses', amount: 680000, previousAmount: 620000, changePercent: 9.7, dueDate: '2024-01-31' },
  { id: 'l3', category: 'current', name: 'Short-term Debt', amount: 500000, previousAmount: 500000, changePercent: 0, dueDate: '2024-06-30', interestRate: 5.5 },
  { id: 'l4', category: 'current', name: 'Current Portion of Long-term Debt', amount: 400000, previousAmount: 400000, changePercent: 0, dueDate: '2024-12-31', interestRate: 4.2 },
  { id: 'l5', category: 'current', name: 'Unearned Revenue', amount: 950000, previousAmount: 820000, changePercent: 15.9, dueDate: '2024-12-31' },
  { id: 'l6', category: 'current', name: 'Income Taxes Payable', amount: 285000, previousAmount: 245000, changePercent: 16.3, dueDate: '2024-04-15' },

  // Long-term Liabilities
  { id: 'l7', category: 'long_term', name: 'Long-term Bank Loan', amount: 3200000, previousAmount: 3400000, changePercent: -5.9, dueDate: '2028-06-30', interestRate: 4.2 },
  { id: 'l8', category: 'long_term', name: 'Bonds Payable', amount: 2000000, previousAmount: 2000000, changePercent: 0, dueDate: '2030-12-31', interestRate: 5.0 },
  { id: 'l9', category: 'long_term', name: 'Deferred Tax Liability', amount: 450000, previousAmount: 420000, changePercent: 7.1 },
  { id: 'l10', category: 'long_term', name: 'Lease Obligations', amount: 780000, previousAmount: 850000, changePercent: -8.2, dueDate: '2027-12-31' },
  { id: 'l11', category: 'long_term', name: 'Pension Liability', amount: 1200000, previousAmount: 1150000, changePercent: 4.3 },
];

// KPI Metrics
export const kpiMetrics: KPIMetric[] = [
  { label: 'Cash Balance', value: 4550000, previousValue: 4095000, format: 'currency', trend: 'up', isPositiveTrendGood: true },
  { label: 'Monthly Revenue', value: 1575000, previousValue: 1620000, format: 'currency', trend: 'down', isPositiveTrendGood: true },
  { label: 'Net Income', value: 305000, previousValue: 329000, format: 'currency', trend: 'down', isPositiveTrendGood: true },
  { label: 'Gross Margin', value: 66.3, previousValue: 65.0, format: 'percentage', trend: 'up', isPositiveTrendGood: true },
  { label: 'Operating Margin', value: 25.5, previousValue: 26.1, format: 'percentage', trend: 'down', isPositiveTrendGood: true },
  { label: 'Current Ratio', value: 2.14, previousValue: 2.08, format: 'ratio', trend: 'up', isPositiveTrendGood: true },
  { label: 'Quick Ratio', value: 1.72, previousValue: 1.65, format: 'ratio', trend: 'up', isPositiveTrendGood: true },
  { label: 'Debt-to-Equity', value: 0.45, previousValue: 0.48, format: 'ratio', trend: 'down', isPositiveTrendGood: false },
];

// Helper function to calculate totals
export const calculateTotals = () => {
  const totalCurrentAssets = assetsData
    .filter(a => a.category === 'current')
    .reduce((sum, a) => sum + a.value, 0);

  const totalFixedAssets = assetsData
    .filter(a => a.category === 'fixed')
    .reduce((sum, a) => sum + a.value, 0);

  const totalIntangibleAssets = assetsData
    .filter(a => a.category === 'intangible')
    .reduce((sum, a) => sum + a.value, 0);

  const totalAssets = totalCurrentAssets + totalFixedAssets + totalIntangibleAssets;

  const totalCurrentLiabilities = liabilitiesData
    .filter(l => l.category === 'current')
    .reduce((sum, l) => sum + l.amount, 0);

  const totalLongTermLiabilities = liabilitiesData
    .filter(l => l.category === 'long_term')
    .reduce((sum, l) => sum + l.amount, 0);

  const totalLiabilities = totalCurrentLiabilities + totalLongTermLiabilities;

  const totalEquity = totalAssets - totalLiabilities;

  return {
    totalCurrentAssets,
    totalFixedAssets,
    totalIntangibleAssets,
    totalAssets,
    totalCurrentLiabilities,
    totalLongTermLiabilities,
    totalLiabilities,
    totalEquity,
  };
};

// Chart data transformations
export const getCashFlowChartData = () => {
  return cashFlowData.map(item => ({
    name: item.month,
    'Operating Inflow': item.operatingInflow,
    'Operating Outflow': -item.operatingOutflow,
    'Investing': item.investingInflow - item.investingOutflow,
    'Financing': item.financingInflow - item.financingOutflow,
    'Net Cash Flow': item.netCashFlow,
    'Cash Balance': item.endingBalance,
  }));
};

export const getPLChartData = () => {
  return plSummaryData.map(item => ({
    name: item.month,
    'Revenue': item.revenue,
    'Gross Profit': item.grossProfit,
    'Operating Income': item.operatingIncome,
    'Net Income': item.netIncome,
    'Budget Revenue': item.budgetRevenue,
    'Budget Net Income': item.budgetNetIncome,
  }));
};

export const getAssetBreakdownData = () => {
  const totals = calculateTotals();
  return [
    { name: 'Current Assets', value: totals.totalCurrentAssets },
    { name: 'Fixed Assets', value: totals.totalFixedAssets },
    { name: 'Intangible Assets', value: totals.totalIntangibleAssets },
  ];
};

export const getLiabilityBreakdownData = () => {
  const totals = calculateTotals();
  return [
    { name: 'Current Liabilities', value: totals.totalCurrentLiabilities },
    { name: 'Long-term Liabilities', value: totals.totalLongTermLiabilities },
    { name: 'Equity', value: totals.totalEquity },
  ];
};
