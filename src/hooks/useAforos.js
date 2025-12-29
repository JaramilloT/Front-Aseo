import { useState, useEffect } from 'react';
import { getAforos } from '../service/aforoService';

export const useAforos = () => {
  const [aforos, setAforos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const cargarAforos = async () => {
    setLoading(true);
    setError(null);
    
    const result = await getAforos();
    
    if (result.success) {
      setAforos(result.data);
    } else {
      setError(result.error);
    }
    
    setLoading(false);
  };

  useEffect(() => {
    cargarAforos();
  }, []);

  return { aforos, loading, error, recargar: cargarAforos };
};