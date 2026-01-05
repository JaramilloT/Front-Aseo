import React from 'react';
import { useAuth } from './hooks/useAuth';
import { LoadingScreen } from './components/LoadingScreen';
import { LoginForm } from './components/LoginForm';
import { Dashboard } from './components/Dashboard';
import { Routes, Route } from 'react-router-dom';
import VerAforos from './aforos/VerAforos';
import RegistrarAforo from './aforos/RegistrarAforo';

function App() {
  const { 
    isLoggedIn, 
    usuario, 
    verificandoSesion, 
    loading, 
    error, 
    login, 
    logout,
    setError 
  } = useAuth();

  if (verificandoSesion) {
    return <LoadingScreen />;
  }

 if (isLoggedIn && usuario) {
  return (
    <Routes>
      <Route
        path="/"
        element={<Dashboard usuario={usuario} onLogout={logout} />}
      />
      <Route
        path="/registrar-aforo"
        element={<RegistrarAforo />}
      />
      <Route
        path="/ver-aforos"
        element={<VerAforos />}
      />
    </Routes>
  );
}
  return (
    <LoginForm 
      onLogin={login}
      loading={loading}
      error={error}
      clearError={() => setError('')}
    />
  );
}

export default App;
