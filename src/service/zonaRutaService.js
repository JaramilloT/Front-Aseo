import { API_URL, fetchWithAuth } from '../Utils/api';

export const getZonasRutas = async () => {
  try {
    const res = await fetchWithAuth(`${API_URL}/zona-rutas`); 
    
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    
    const data = await res.json();
    
    if (Array.isArray(data)) {
      return { success: true, data };
    } else if (data.data && Array.isArray(data.data)) {
      return { success: true, data: data.data };
    }
    
    return { success: true, data };
  } catch (e) {
    console.error('Error en getZonasRutas:', e);
    return { success: false, error: 'Error cargando zonas' };
  }
};

export const getColoresRutas = async () => {
  try {
    const res = await fetchWithAuth(`${API_URL}/zona-rutas/colores`);
    
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    
    const data = await res.json();
    
    if (Array.isArray(data)) {
      return { success: true, data };
    }
    
    return { success: true, data: data.data || [] };
  } catch (e) {
    console.error('Error en getColoresRutas:', e);
    return { success: false, error: 'Error cargando colores' };
  }
};

export const getZonasPorColor = async (color) => {
  try {
    const res = await fetchWithAuth(`${API_URL}/zona-rutas/color/${encodeURIComponent(color)}`); // ✅ CAMBIO: zona-rutas
    
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    
    const data = await res.json();
    
    if (Array.isArray(data)) {
      return { success: true, data };
    } else if (data.data && Array.isArray(data.data)) {
      return { success: true, data: data.data };
    }
    
    return { success: true, data };
  } catch (e) {
    console.error('Error en getZonasPorColor:', e);
    return { success: false, error: 'Error cargando zonas por color' };
  }
};