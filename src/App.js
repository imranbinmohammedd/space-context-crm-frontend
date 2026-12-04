import { BrowserRouter as Router, Routes, Route, Navigate, Outlet, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './auth/AuthContext';
import LayerWorkspace from './pages/LayerWorkspace';
import LeadDetail from './pages/LeadDetail';
import AddContact from './pages/AddContact';
import Login from './pages/Login';
import TeamUsers from './pages/TeamUsers';
import Layout from './components/Layout';

function RequireAuth() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <div className="p-8 text-sm text-slate-500">Checking your session...</div>;
  if (!user) return <Navigate to="/login" state={{ from: location }} replace />;
  return <Outlet />;
}

function RequireAdmin() {
  const { user } = useAuth();
  return user?.role === 'ADMIN' ? <TeamUsers /> : <Navigate to="/" replace />;
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route element={<RequireAuth />}>
            <Route element={<Layout />}>
              <Route path="/" element={<LayerWorkspace />} />
              <Route path="/layers/:layerNumber" element={<LayerWorkspace />} />
              <Route path="/leads" element={<Navigate to="/layers/1?section=inbox" replace />} />
              <Route path="/leads/:id" element={<LeadDetail />} />
              <Route path="/contacts" element={<Navigate to="/layers/1?section=contacts" replace />} />
              <Route path="/team" element={<RequireAdmin />} />
            </Route>
            <Route path="/contact-entry" element={<AddContact />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;