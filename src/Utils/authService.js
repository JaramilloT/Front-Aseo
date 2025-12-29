import api from './api';
import { STORAGE_KEYS } from './constants';

export const authService = {
  login: async (credentials) => {
    const data = await api('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });

    localStorage.setItem(STORAGE_KEYS.TOKEN, data.token);
    localStorage.setItem(STORAGE_KEYS.USUARIO, JSON.stringify(data.usuario));

    return data;
  },

  verificarSesion: async () => {
    return await api('/auth/verificar');
  },

  logout: () => {
    localStorage.removeItem(STORAGE_KEYS.TOKEN);
    localStorage.removeItem(STORAGE_KEYS.USUARIO);
  },

  obtenerSesion: () => {
    const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
    const usuarioStr = localStorage.getItem(STORAGE_KEYS.USUARIO);

    return {
      token,
      usuario: usuarioStr ? JSON.parse(usuarioStr) : null,
    };
  },
};
