
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';

import DashboardPage from './pages/DashboardPage';
import DocumentsPage from './pages/DocumentsPage';
import ClientsPage from './pages/ClientsPage';
import NewClientPage from './pages/NewClientPage';
import CasesPage from './pages/CasesPage';
import NewCasePage from './pages/NewCasePage';
import TasksPage from './pages/TasksPage';
import BillingPage from './pages/BillingPage';
import InvoicingSpacePage from './pages/InvoicingSpacePage';
import NewBillingDocumentPage from './pages/NewBillingDocumentPage';
import NewDocumentFormPage from './pages/NewDocumentFormPage';
import ValidationPage from './pages/ValidationPage';
import MeetingsPage from './pages/MeetingsPage';
import ForensicsLabPage from './pages/ForensicsLabPage';
import ForensicsSettingsPage from './pages/ForensicsSettingsPage';
import CaseDetailPage from './pages/CaseDetailPage';

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="flex h-screen bg-gray-50 text-gray-800 font-sans">
        <Sidebar />
        <main className="flex-1 flex flex-col overflow-hidden">
          <Header />
          <div className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-4 md:p-8">
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/documents" element={<DocumentsPage />} />
              <Route path="/clients" element={<ClientsPage />} />
              <Route path="/new-client" element={<NewClientPage />} />
              <Route path="/cases" element={<CasesPage />} />
              <Route path="/case/:caseId" element={<CaseDetailPage />} />
              <Route path="/new-case" element={<NewCasePage />} />
              <Route path="/tasks" element={<TasksPage />} />
              <Route path="/billing" element={<BillingPage />} />
              <Route path="/invoicing-space" element={<InvoicingSpacePage />} />
              <Route path="/new-billing-document" element={<NewBillingDocumentPage />} />
              <Route path="/new-document-form" element={<NewDocumentFormPage />} />
              <Route path="/validation" element={<ValidationPage />} />
              <Route path="/meetings" element={<MeetingsPage />} />
              <Route path="/forensics-lab" element={<ForensicsLabPage />} />
              <Route path="/forensics-settings" element={<ForensicsSettingsPage />} />
            </Routes>
          </div>
        </main>
      </div>
    </HashRouter>
  );
};

export default App;
