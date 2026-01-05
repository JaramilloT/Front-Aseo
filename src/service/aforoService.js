import { API_URL } from '../Utils/api';

/* =======================
   CREAR AFORO (YA EXISTE)
======================= */
export const crearAforo = async (payload) => {
  try {
    const token = localStorage.getItem('token');

    if (!token) {
      return { success: false, error: 'No hay token de autenticación' };
    }

    const res = await fetch(`${API_URL}/aforos`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(payload)
    });

    const data = await res.json();

    if (!res.ok) {
      return {
        success: false,
        error: data.error || data.message || 'Error al crear aforo'
      };
    }

    return { success: true, data };
  } catch (err) {
    console.error('Error en crearAforo:', err);
    return { success: false, error: err.message };
  }
};

/* =======================
   OBTENER AFOROS
======================= */
export const getAforos = async () => {
  try {
    const token = localStorage.getItem('token');

    if (!token) {
      return { success: false, error: 'No hay token de autenticación' };
    }

    const res = await fetch(`${API_URL}/aforos`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    const data = await res.json();

    if (!res.ok) {
      return {
        success: false,
        error: data.error || 'Error al obtener aforos'
      };
    }

    return { success: true, data };
  } catch (err) {
    console.error('Error en getAforos:', err);
    return { success: false, error: err.message };
  }
};

/* =======================
   ELIMINAR AFORO
======================= */
export const deleteAforo = async (id) => {
  try {
    const token = localStorage.getItem('token');

    if (!token) {
      return { success: false, error: 'No hay token de autenticación' };
    }

    const res = await fetch(`${API_URL}/aforos/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    const data = await res.json();

    if (!res.ok) {
      return {
        success: false,
        error: data.error || 'Error al eliminar aforo'
      };
    }

    return { success: true };
  } catch (err) {
    console.error('Error en deleteAforo:', err);
    return { success: false, error: err.message };
  }
};
