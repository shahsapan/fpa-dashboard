import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components';
import {
  DashboardPage,
  CashFlowPage,
  PLPage,
  AssetsPage,
  LiabilitiesPage,
} from './pages';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/cashflow" element={<CashFlowPage />} />
          <Route path="/pnl" element={<PLPage />} />
          <Route path="/assets" element={<AssetsPage />} />
          <Route path="/liabilities" element={<LiabilitiesPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
