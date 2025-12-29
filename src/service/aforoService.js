import { API_URL } from '../Utils/api';

export const crearAforo = async (payload) => {
  try {
    const token = localStorage.getItem('token');
    
    console.log('Enviando aforo:', payload);
    console.log('Token presente:', token ? 'Sí' : 'No');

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

    console.log('Response status:', res.status);

    const data = await res.json();
    console.log('Response data:', data);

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