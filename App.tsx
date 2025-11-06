
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Customers from './pages/Customers';
import AddCustomer from './pages/AddCustomer';
import Sales from './pages/Sales';
import Invoices from './pages/Invoices';
import Reports from './pages/Reports';
import Employees from './pages/hr/Employees';
import Performance from './pages/hr/Performance';
import Objectives from './pages/hr/Objectives';
import Messages from './pages/Messages';
import { AppContextProvider } from './context/AppContext';

const App: React.FC = () => {
  return (
    <AppContextProvider>
        <Router>
            <div className="flex bg-gray-100 min-h-screen" dir="rtl">
                <Sidebar />
                <main className="flex-1 p-8">
                    <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/customers" element={<Customers />} />
                        <Route path="/customers/new" element={<AddCustomer />} />
                        <Route path="/sales" element={<Sales />} />
                        <Route path="/invoices" element={<Invoices />} />
                        <Route path="/reports" element={<Reports />} />
                        <Route path="/hr/employees" element={<Employees />} />
                        <Route path="/hr/performance" element={<Performance />} />
                        <Route path="/hr/objectives" element={<Objectives />} />
                        <Route path="/messages" element={<Messages />} />
                    </Routes>
                </main>
            </div>
        </Router>
    </AppContextProvider>
  );
};

export default App;
