import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Layout } from './components/Layout/Layout';
import { Login } from './pages/Login';
import { Plantilla } from './pages/Plantilla';
import { Calendario } from './pages/Calendario';
import { Estadisticas } from './pages/Estadisticas';
import { Comunicacion } from './pages/Comunicacion';
import { Dashboard } from './pages/Dashboard';

function App() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
        <p>Cargando...</p>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="plantilla" element={<Plantilla />} />
        <Route path="calendario" element={<Calendario />} />
        <Route path="estadisticas" element={<Estadisticas />} />
        <Route path="comunicacion" element={<Comunicacion />} />
      </Route>
      <Route path="*" element={<Navigate to={user ? '/' : '/login'} replace />} />
    </Routes>
  );
}

export default App;
