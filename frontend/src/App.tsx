import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import SuperAdminLayout from './layouts/SuperAdminLayout';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import SalonsPage from './pages/admin/SalonsPage';
import OwnerLayout from './layouts/OwnerLayout';
import OwnerDashboardPage from './pages/owner/OwnerDashboardPage';
import POSPage from './pages/pos/POSPage';
import CRMPage from './pages/crm/CRMPage';
import InventoryPage from './pages/inventory/InventoryPage';
import StaffPayrollPage from './pages/payroll/StaffPayrollPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        
        {/* Super Admin Routes */}
        <Route path="/admin" element={<SuperAdminLayout />}>
          <Route index element={<AdminDashboardPage />} />
          <Route path="salons" element={<SalonsPage />} />
          <Route path="subscriptions" element={<div className="p-10 text-xl">Subscriptions Page Placeholder</div>} />
          <Route path="tickets" element={<div className="p-10 text-xl">Tickets Page Placeholder</div>} />
          <Route path="settings" element={<div className="p-10 text-xl">Settings Page Placeholder</div>} />
        </Route>

        {/* Salon Owner Routes */}
        <Route path="/dashboard" element={<OwnerLayout />}>
          <Route index element={<OwnerDashboardPage />} />
          <Route path="calendar" element={<div className="p-10 text-xl">Calendar Placeholder</div>} />
          <Route path="pos" element={<POSPage />} />
          <Route path="crm" element={<CRMPage />} />
          <Route path="inventory" element={<InventoryPage />} />
          <Route path="branches" element={<div className="p-10 text-xl">Branches Placeholder</div>} />
          <Route path="staff" element={<StaffPayrollPage />} />
          <Route path="settings" element={<div className="p-10 text-xl">Settings Placeholder</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
