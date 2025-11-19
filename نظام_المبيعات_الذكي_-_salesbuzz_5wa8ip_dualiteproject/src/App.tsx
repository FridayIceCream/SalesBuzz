import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import CustomerAnalysis from './components/CustomerAnalysis';
import LeadQualification from './components/LeadQualification';
import SalesScripts from './components/SalesScripts';
import MessageComposer from './components/MessageComposer';
import PerformanceReports from './components/PerformanceReports';
import SalesPlan from './components/SalesPlan';
import MarketingStrategies from './components/MarketingStrategies';

function App() {
  const [activeSection, setActiveSection] = useState('dashboard');

  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard />;
      case 'customer-analysis':
        return <CustomerAnalysis />;
      case 'lead-qualification':
        return <LeadQualification />;
      case 'sales-scripts':
        return <SalesScripts />;
      case 'messages':
        return <MessageComposer />;
      case 'reports':
        return <PerformanceReports />;
      case 'sales-plan':
        return <SalesPlan />;
      case 'marketing':
        return <MarketingStrategies />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50" dir="rtl">
      <Header />
      <div className="flex">
        <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          {renderSection()}
        </main>
      </div>
    </div>
  );
}

export default App;
