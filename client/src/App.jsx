// src/App.jsx

import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import ProtectedRoute from './components/common/ProtectedRoute';
import PublicRoute from './components/common/PublicRoute';
import RoleRoute from './components/common/RoleRoute';
import DashboardLayout from './components/layout/DashboardLayout';
import Loader from './components/common/Loader';
import ErrorBoundary from './components/common/ErrorBoundary';
import StepRoute from './components/common/StepRoute';

// PERFORMANCE: every page is loaded on demand (code splitting). Before, the
// browser had to download the code for ALL pages - charts, admin screens, the
// landing page - before showing anything. Now it downloads only the page being
// opened; the rest arrive when the user navigates there.
const LandingPage = lazy(() => import('./pages/LandingPage'));
const Login = lazy(() => import('./pages/auth/Login'));
const Onboarding = lazy(() => import('./pages/auth/Onboarding'));
const Renew = lazy(() => import('./pages/auth/Renew'));
const Register = lazy(() => import('./pages/auth/Register'));
const ForgotPassword = lazy(() => import('./pages/auth/ForgotPassword'));
const ResetPassword = lazy(() => import('./pages/auth/ResetPassword'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Products = lazy(() => import('./pages/Products'));
const Categories = lazy(() => import('./pages/Categories'));
const Suppliers = lazy(() => import('./pages/Suppliers'));
const Purchases = lazy(() => import('./pages/Purchases'));
const Customers = lazy(() => import('./pages/Customers'));
const Sales = lazy(() => import('./pages/Sales'));
const StockAlerts = lazy(() => import('./pages/StockAlerts'));
const UserManagement = lazy(() => import('./pages/admin/UserManagement'));
const StaffPasswords = lazy(() => import('./pages/admin/StaffPasswords'));
const Reports = lazy(() => import('./pages/admin/Reports'));
const Analytics = lazy(() => import('./pages/admin/Analytics'));
const AIInsights = lazy(() => import('./pages/admin/AIInsights'));
const ActivityLogs = lazy(() => import('./pages/admin/ActivityLogs'));
const Settings = lazy(() => import('./pages/admin/Settings'));
const Profile = lazy(() => import('./pages/Profile'));
const Attendance = lazy(() => import('./pages/Attendance'));


function App() {
  return (
    <MotionConfig reducedMotion="user">
    <BrowserRouter>
      <AuthProvider>
        <ToastProvider>
          <ErrorBoundary>
          <Suspense fallback={<Loader label="Loading..." />}>
          <Routes>
            <Route path="/" element={<LandingPage />} />

            {/* Public routes */}
            <Route
              path="/login"
              element={
                <PublicRoute>
                  <Login />
                </PublicRoute>
              }
            />
            <Route path="/register" element={<Register />} />

            {/* New-business sign-up steps and the renewal page. Each is
                only reachable by the accounts it is meant for (StepRoute). */}
            <Route
              path="/onboarding"
              element={
                <StepRoute step="onboarding">
                  <Onboarding />
                </StepRoute>
              }
            />
            <Route
              path="/renew"
              element={
                <StepRoute step="renew">
                  <Renew />
                </StepRoute>
              }
            />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password/:token" element={<ResetPassword />} />

            {/* Protected routes - all share the Sidebar + Navbar shell */}
            <Route
              element={
                <ProtectedRoute>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/products" element={<Products />} />
              <Route path="/categories" element={<Categories />} />
              <Route path="/suppliers" element={<Suppliers />} />
              <Route
                path="/purchases"
                element={
                  <RoleRoute allowedRoles={['admin', 'manager']}>
                    <Purchases />
                  </RoleRoute>
                }
              />
              <Route path="/alerts" element={<StockAlerts />} />
              <Route path="/customers" element={<Customers />} />
              <Route path="/sales" element={<Sales />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/attendance" element={<Attendance />} />
              <Route
                path="/admin/users"
                element={
                  <RoleRoute allowedRoles={['admin', 'manager']}>
                    <UserManagement />
                  </RoleRoute>
                }
              />
              <Route
                path="/admin/staff-passwords"
                element={
                  <RoleRoute allowedRoles={['admin', 'manager']}>
                    <StaffPasswords />
                  </RoleRoute>
                }
              />
              <Route
                path="/admin/reports"
                element={
                  <RoleRoute allowedRoles={['admin', 'manager']}>
                    <Reports />
                  </RoleRoute>
                }
              />
              <Route
                path="/admin/analytics"
                element={
                  <RoleRoute allowedRoles={['admin', 'manager']}>
                    <Analytics />
                  </RoleRoute>
                }
              />
              <Route
                path="/admin/ai-insights"
                element={
                  <RoleRoute allowedRoles={['admin', 'manager']}>
                    <AIInsights />
                  </RoleRoute>
                }
              />
              <Route
                path="/admin/activity-logs"
                element={
                  <RoleRoute allowedRoles={['admin']}>
                    <ActivityLogs />
                  </RoleRoute>
                }
              />
              <Route
                path="/admin/settings"
                element={
                  <RoleRoute allowedRoles={['admin']}>
                    <Settings />
                  </RoleRoute>
                }
              />
            </Route>

            {/* Catch-all: unknown paths go to dashboard - ProtectedRoute
                bounces unauthenticated users on to /login from there,
                exactly as it did before this change. */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
          </Suspense>
          </ErrorBoundary>
        </ToastProvider>
      </AuthProvider>
    </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
