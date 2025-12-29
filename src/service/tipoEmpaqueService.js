import { API_URL, fetchWithAuth } from '../Utils/api';

export const getTiposEmpaque = async () => {
  try {
    const res = await fetchWithAuth(`${API_URL}/tipo-empaque`); 
    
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
    console.error('Error en getTiposEmpaque:', e);
    return { success: false, error: 'Error cargando tipos de empaque' };
  }
};

export const getTipoEmpaqueById = async (id) => {
  try {
    const res = await fetchWithAuth(`${API_URL}/tipo-empaque/${id}`); 
    
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    
    const data = await res.json();
    return { success: true, data };
  } catch (e) {
    console.error('Error en getTipoEmpaqueById:', e);
    return { success: false, error: 'Error cargando tipo de empaque' };
  }
};