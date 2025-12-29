import { useState, useEffect } from 'react';
import { authService } from '../Utils/authService';

export const useAuth = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [usuario, setUsuario] = useState(null);
  const [verificandoSesion, setVerificandoSesion] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    verificarSesionActiva();
  }, []);

  const verificarSesionActiva = async () => {
    const { token, usuario } = authService.obtenerSesion();

    if (token && usuario) {
      try {
        const data = await authService.verificarSesion();
        setUsuario(data.usuario);
        setIsLoggedIn(true);
      } catch {
        authService.logout();
      }
    }

    setVerificandoSesion(false);
  };

  const login = async (credentials) => {
    setLoading(true);
    setError('');

    try {
      await authService.login(credentials);
      const { usuario } = authService.obtenerSesion();
      setUsuario(usuario);
      setIsLoggedIn(true);
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    authService.logout();
    setUsuario(null);
    setIsLoggedIn(false);
  };

  return {
    isLoggedIn,
    usuario,
    verificandoSesion,
    loading,
    error,
    login,
    logout,
    setError,
  };
};
