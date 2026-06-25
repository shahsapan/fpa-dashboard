# FP&A Executive Dashboard

A modern, interactive Financial Planning & Analysis dashboard built with React, TypeScript, and Tailwind CSS.

## Features

- **Executive Dashboard**: High-level KPIs and financial overview
- **Monthly Cash Flow**: Track cash inflows and outflows by activity type
- **P&L Statement**: Revenue, expenses, and profitability analysis with variance tracking
- **Assets Management**: Current, fixed, and intangible assets breakdown
- **Liabilities Overview**: Current and long-term liabilities with debt analysis

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Recharts** - Charts and data visualization
- **React Router** - Navigation
- **Lucide React** - Icons

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
   ```bash
   cd fpa-dashboard
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
fpa-dashboard/
├── src/
│   ├── components/       # Reusable UI components
│   │   ├── Layout.tsx    # Main layout with navigation
│   │   ├── KPICard.tsx   # KPI display cards
│   │   ├── ChartCard.tsx # Chart wrapper component
│   │   └── DataTable.tsx # Data table component
│   ├── pages/            # Page components
│   │   ├── DashboardPage.tsx
│   │   ├── CashFlowPage.tsx
│   │   ├── PLPage.tsx
│   │   ├── AssetsPage.tsx
│   │   └── LiabilitiesPage.tsx
│   ├── data/             # Mock financial data
│   │   └── mockData.ts
│   ├── types/            # TypeScript type definitions
│   │   └── index.ts
│   ├── App.tsx           # Main application component
│   ├── main.tsx          # Application entry point
│   └── index.css         # Global styles
├── public/               # Static assets
├── PRD.md               # Product Requirements Document
└── package.json         # Project dependencies
```

## Sample Data

The dashboard uses realistic mock financial data including:

- 12 months of cash flow data (Operating, Investing, Financing activities)
- Monthly P&L statements with budget comparison
- Asset breakdown (Current, Fixed, Intangible)
- Liability details with maturity analysis
- Key financial ratios (Current Ratio, Quick Ratio, Debt-to-Equity)

## Key Features by View

### Dashboard
- Summary KPI cards with trend indicators
- YTD revenue, net income, and cash flow highlights
- Asset and liability composition charts
- Quick navigation to detailed views

### Cash Flow
- Waterfall, trend, and breakdown view modes
- Stacked bar charts by activity type
- Monthly detail table
- Net cash flow analysis

### P&L Statement
- Summary, detail, and variance view modes
- Revenue and profitability trends
- Margin analysis (Gross, Operating, Net)
- Budget vs Actual comparison

### Assets
- Overview and detail view modes
- Pie chart composition breakdown
- Current vs previous period comparison
- Category-specific detail cards

### Liabilities
- Overview, detail, and maturity view modes
- Capital structure visualization
- Debt maturity schedule
- Interest rate analysis

## Customization

### Adding New Data

Edit `/src/data/mockData.ts` to modify the sample financial data.

### Styling

The application uses Tailwind CSS. Customize colors in `tailwind.config.js`:

```javascript
colors: {
  primary: {
    500: '#1a365d', // Main brand color
    // ... other shades
  },
  accent: {
    green: '#38a169',  // Positive values
    orange: '#dd6b20', // Warnings
    red: '#e53e3e',    // Negative values
  }
}
```

## License

MIT
