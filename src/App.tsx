import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';

// Modules
import { DashboardModule } from './components/modules/DashboardModule';
import { AcademicModule } from './components/modules/AcademicModule';
import { PedagogyModule } from './components/modules/PedagogyModule';
import { StaffModule } from './components/modules/StaffModule';
import { FinanceModule } from './components/modules/FinanceModule';
import { InfrastructureModule } from './components/modules/InfrastructureModule';
import { CommunicationModule } from './components/modules/CommunicationModule';
import { LibraryModule } from './components/modules/LibraryModule';
import { ResearchModule } from './components/modules/ResearchModule';
import { StudentLifeModule } from './components/modules/StudentLifeModule';
import { SecurityModule } from './components/modules/SecurityModule';
import { AiPredictiveModule } from './components/modules/AiPredictiveModule';

const MainContent: React.FC = () => {
  const { activeModule } = useApp();

  switch (activeModule) {
    case 'dashboard':
      return <DashboardModule />;
    case 'academic':
      return <AcademicModule />;
    case 'pedagogy':
      return <PedagogyModule />;
    case 'staff':
      return <StaffModule />;
    case 'finances':
      return <FinanceModule />;
    case 'infrastructure':
      return <InfrastructureModule />;
    case 'communication':
      return <CommunicationModule />;
    case 'library':
      return <LibraryModule />;
    case 'research':
      return <ResearchModule />;
    case 'studentLife':
      return <StudentLifeModule />;
    case 'security':
      return <SecurityModule />;
    case 'aiPredictive':
      return <AiPredictiveModule />;
    default:
      return <DashboardModule />;
  }
};

export default function App() {
  return (
    <AppProvider>
      <div id="edugestion-erp-app" className="flex h-screen w-full bg-slate-50 text-slate-900 font-sans overflow-hidden">
        <Sidebar />
        <div className="flex-1 flex flex-col h-full overflow-hidden">
          <Header />
          <main id="app-main-content-wrapper" className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-6">
            <MainContent />
          </main>
        </div>
      </div>
    </AppProvider>
  );
}
