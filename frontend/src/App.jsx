import { useEffect, useState, useRef } from 'react';
import { Routes, Route, Navigate } from 'react-router';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Logout from './pages/Logout';
import trackPageVisit from './utils/trackPageVisit';

import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import ForgotPassword from './pages/ForgotPassword';
import ProtectedRoute from './components/ProtectedRoute';
import ResetPassword from './pages/ResetPassword';
import Sidebar from './components/Sidebar';
import Ecommerce from './pages/Ecommerce';
import CRM from './pages/CRM';
import Crypto from './pages/Crypto';
import Projects from './pages/Projects';
import Job from './pages/Job';
import Blog from './pages/Blog';
import NFT from './pages/NFT';

import './App.css';

function DashboardLayout({ children }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('dashboard-theme') || 'light';
  });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const hasTrackedVisit = useRef(false);

  useEffect(() => {
    if (hasTrackedVisit.current) {
      return;
    }

    hasTrackedVisit.current = true;
    trackPageVisit();
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);

    localStorage.setItem('dashboard-theme', theme);
  }, [theme]);

  return (
  <div className="dashboard-layout">
    <Sidebar
      isOpen={sidebarOpen}
      onClose={() => setSidebarOpen(false)}
    />

    {sidebarOpen && (
      <div
        className="sidebar-overlay"
        onClick={() => setSidebarOpen(false)}
      />
    )}

    <div className="main-content">
        <Navbar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          theme={theme}
          onThemeChange={setTheme}
          onToggleSidebar={() => setSidebarOpen(true)}
        />

        {children || <Dashboard searchQuery={searchQuery} />}
      </div>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={<Navigate to="/dashboard-analytics" replace />}
      />

      <Route
        path="/dashboard-analytics"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard-ecommerce"
        element={
          <ProtectedRoute>
            <DashboardLayout>
              <Ecommerce />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard-crm"
        element={
          <ProtectedRoute>
            <DashboardLayout>
              <CRM />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard-crypto"
        element={
          <ProtectedRoute>
            <DashboardLayout>
              <Crypto />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard-projects"
        element={
          <ProtectedRoute>
            <DashboardLayout>
              <Projects />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard-job"
        element={
          <ProtectedRoute>
            <DashboardLayout>
              <Job />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard-blog"
        element={
          <ProtectedRoute>
            <DashboardLayout>
              <Blog />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard-nft"
        element={
          <ProtectedRoute>
            <DashboardLayout>
              <NFT />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/auth-reset-password-basic/:uid/:token"
        element={<ResetPassword />}
      />
      <Route path="/auth-signin-basic" element={<SignIn />} />
      <Route
        path="/auth-pass-reset-basic"
        element={<ForgotPassword />}
      />
      <Route path="/auth-signup-basic" element={<SignUp />} />
      <Route path="/auth-logout-basic" element={<Logout />} />
    </Routes>
  );
}

export default App;
