import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './auth/auth.context';
import { RouteGuard } from './components/RouteGuard';
import { LoginPage } from './pages/LoginPage';
import { StudentSpace } from './pages/StudentSpace';
import { AdminDashboard } from './pages/AdminDashboard';
import { UnauthorizedPage } from './pages/UnauthorizedPage';
import { Role } from './types/api.types';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/unauthorized" element={<UnauthorizedPage />} />

          <Route
            path="/student/mi-espacio"
            element={
              <RouteGuard allowedRoles={[Role.STUDENT]}>
                <StudentSpace />
              </RouteGuard>
            }
          />

          <Route
            path="/admin/dashboard"
            element={
              <RouteGuard allowedRoles={[Role.ADMIN]}>
                <AdminDashboard />
              </RouteGuard>
            }
          />

          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
