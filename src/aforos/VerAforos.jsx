import React, { useEffect, useState } from 'react';
import { getAforos, deleteAforo } from '../service/aforoService';
import { getColoresRutas } from '../service/zonaRutaService';
import { API_URL } from '../Utils/api';
import { useNavigate } from 'react-router-dom';

const VerAforos = () => {
  const navigate = useNavigate();
  const [aforos, setAforos] = useState([]);
  const [aforosFiltrados, setAforosFiltrados] = useState([]);
  const [detalles, setDetalles] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Estados para filtros
  const [colores, setColores] = useState([]);
  const [filtroColor, setFiltroColor] = useState('');
  const [filtroFecha, setFiltroFecha] = useState('');

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    setLoading(true);
    
    try {
      // Cargar aforos y colores en paralelo
      const [resAforos, resColores] = await Promise.all([
        getAforos(),
        getColoresRutas()
      ]);

      if (!resAforos.success) {
        setError(resAforos.error);
      } else {
        console.log('Aforos recibidos:', resAforos.data);
        console.log('Primer aforo:', resAforos.data[0]);
        setAforos(resAforos.data || []);
        setAforosFiltrados(resAforos.data || []);
      }

      // Procesar colores - convertir a array de strings
      let coloresUnicos = [];
      
      if (resColores.success && Array.isArray(resColores.data)) {
        // Si viene como array de objetos { color: "Azul" }
        coloresUnicos = resColores.data.map(c => c.color || c).filter(Boolean);
      } else if (Array.isArray(resColores)) {
        // Si viene directamente como array
        coloresUnicos = resColores.map(c => c.color || c).filter(Boolean);
      } else {
        // Si no hay respuesta, extraer de los aforos
        coloresUnicos = [...new Set(
          (resAforos.data || [])
            .map(a => a.color_ruta)
            .filter(Boolean)
        )];
      }
      
      // Eliminar duplicados y ordenar
      const coloresSet = new Set(coloresUnicos);
      setColores(Array.from(coloresSet).sort());
    } catch (err) {
      console.error('Error cargando datos:', err);
      setError('Error al cargar los datos');
    } finally {
      setLoading(false);
    }
  };

  // Aplicar filtros cuando cambien
  useEffect(() => {
    aplicarFiltros();
  }, [filtroColor, filtroFecha, aforos]);

  const aplicarFiltros = () => {
    let resultado = [...aforos];

    // Filtrar por color
    if (filtroColor) {
      resultado = resultado.filter(
        aforo => aforo.color_ruta?.toLowerCase() === filtroColor.toLowerCase()
      );
    }

    // Filtrar por fecha
    if (filtroFecha) {
      console.log('Fecha seleccionada:', filtroFecha);
      console.log('Fechas en aforos:', aforos.map(a => a.fecha));
      
      resultado = resultado.filter(aforo => {
        // Normalizar ambas fechas para comparación
        const fechaAforo = aforo.fecha ? aforo.fecha.split('T')[0] : aforo.fecha;
        console.log('Comparando:', fechaAforo, '===', filtroFecha);
        return fechaAforo === filtroFecha;
      });
      
      console.log('Resultados filtrados:', resultado.length);
    }

    setAforosFiltrados(resultado);
  };

  const limpiarFiltros = () => {
    setFiltroColor('');
    setFiltroFecha('');
  };

  const toggleDetalles = async (aforoId) => {
    if (detalles[aforoId]) {
      setDetalles(prev => {
        const copy = { ...prev };
        delete copy[aforoId];
        return copy;
      });
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${API_URL}/aforos/${aforoId}/detalles`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await res.json();
      setDetalles(prev => ({ ...prev, [aforoId]: data }));
    } catch (err) {
      alert('Error al cargar detalles');
    }
  };

  const eliminar = async (id) => {
    if (!confirm('¿Eliminar este aforo?')) return;

    const res = await deleteAforo(id);
    if (!res.success) {
      alert(res.error);
    } else {
      alert('Aforo eliminado correctamente');
      cargarDatos();
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6 flex items-center justify-center">
        <div className="bg-white p-8 rounded-2xl shadow-lg">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="text-gray-600 mt-4 text-center">Cargando aforos...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6 flex items-center justify-center">
        <div className="bg-red-50 p-8 rounded-2xl shadow-lg border-2 border-red-200 max-w-md">
          <p className="text-red-600 text-center mb-4">{error}</p>
          <button
            onClick={cargarDatos}
            className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-4 font-medium transition-colors"
          >
            ← Volver
          </button>
          
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Aforos Registrados
          </h1>
          <p className="text-gray-600">Consulta y gestiona los registros de aforos</p>
        </div>

        {/* Panel de Filtros */}
        <div className="bg-white p-6 rounded-2xl shadow-lg mb-6 border border-gray-200">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-blue-600 text-xl"></span>
            <h3 className="font-semibold text-lg text-gray-800">Filtros de Búsqueda</h3>
          </div>
          
          <div className="grid md:grid-cols-3 gap-4">
            {/* Filtro por Color */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                <span className="text-blue-600"></span>
                Color de Ruta
              </label>
              <select
                value={filtroColor}
                onChange={(e) => setFiltroColor(e.target.value)}
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-gray-50 hover:bg-white"
              >
                <option value="">Todos los colores</option>
                {colores.map((color, index) => (
                  <option key={`color-${color}-${index}`} value={color}>
                    {color}
                  </option>
                ))}
              </select>
            </div>

            {/* Filtro por Fecha */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                <span className="text-blue-600"></span>
                Fecha
              </label>
              <input
                type="date"
                value={filtroFecha}
                onChange={(e) => setFiltroFecha(e.target.value)}
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-gray-50 hover:bg-white"
              />
            </div>

            {/* Botón limpiar filtros */}
            <div className="flex items-end">
              <button
                onClick={limpiarFiltros}
                className="w-full px-4 py-2.5 bg-gradient-to-r from-gray-500 to-gray-600 text-white rounded-xl hover:from-gray-600 hover:to-gray-700 transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 font-medium"
              >
                Limpiar Filtros
              </button>
            </div>
          </div>

          {/* Contador de resultados */}
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-600">
                Mostrando <span className="font-semibold text-blue-600">{aforosFiltrados.length}</span> de <span className="font-semibold">{aforos.length}</span> aforos
              </p>
              {(filtroColor || filtroFecha) && (
                <div className="flex gap-2">
                  {filtroColor && (
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                      {filtroColor}
                    </span>
                  )}
                  {filtroFecha && (
                    <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">
                      {filtroFecha}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Lista de Aforos */}
        {aforosFiltrados.length === 0 && (
          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-200 rounded-2xl p-8 text-center shadow-lg">
            <div className="text-5xl mb-4"></div>
            <p className="text-yellow-800 font-medium text-lg">
              {aforos.length === 0 
                ? 'No hay aforos registrados.' 
                : 'No hay aforos que coincidan con los filtros seleccionados.'}
            </p>
            {aforos.length > 0 && (
              <button
                onClick={limpiarFiltros}
                className="mt-4 px-6 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition"
              >
                Ver todos los aforos
              </button>
            )}
          </div>
        )}

        <div className="space-y-4">
          {aforosFiltrados.map(aforo => (
            <div key={aforo.id} className="bg-white border-2 border-gray-200 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
              {/* Header del card */}
              <div className="flex items-start justify-between mb-4 pb-4 border-b border-gray-200">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold uppercase">
                      {aforo.tipo_aforo}
                    </span>
                    {aforo.color_ruta && (
                      <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-bold">
                        {aforo.color_ruta}
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">{aforo.nombre_zona || 'Sin zona'}</h3>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">Fecha</p>
                  <p className="text-lg font-bold text-gray-800">{aforo.fecha}</p>
                  <p className="text-sm text-gray-600">{aforo.hora}</p>
                </div>
              </div>

              {/* Info grid */}
              <div className="grid md:grid-cols-3 gap-4 mb-4">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-xl">
                  <p className="text-xs text-blue-600 font-medium mb-1">Volumen Total</p>
                  <p className="text-2xl font-bold text-blue-700">{aforo.total_volumen_m3} m³</p>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-xl">
                  <p className="text-xs text-green-600 font-medium mb-1">Peso Total</p>
                  <p className="text-2xl font-bold text-green-700">{aforo.total_peso_kg} kg</p>
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-xl">
                  <p className="text-xs text-purple-600 font-medium mb-1">Aforador</p>
                  <p className="text-lg font-bold text-purple-700">{aforo.nombre_aforador || 'N/A'}</p>
                </div>
              </div>

              {aforo.observaciones && (
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-3 rounded-lg mb-4">
                  <p className="text-sm text-yellow-800">
                    <strong className="font-semibold">Observaciones:</strong> {aforo.observaciones}
                  </p>
                </div>
              )}

              {/* Botones de acción */}
              <div className="flex gap-3">
                <button
                  onClick={() => toggleDetalles(aforo.id)}
                  className="flex-1 px-4 py-2.5 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 font-medium"
                >
                  {detalles[aforo.id] ? (
                    <>
                      Ocultar Detalles
                    </>
                  ) : (
                    <>
                      Ver Detalles
                    </>
                  )}
                </button>

                <button
                  onClick={() => eliminar(aforo.id)}
                  className="px-4 py-2.5 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl hover:from-red-600 hover:to-red-700 transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 font-medium"
                >
                  Eliminar
                </button>
              </div>

              {/* Detalles expandibles */}
              {detalles[aforo.id] && (
                <div className="mt-6 pt-6 border-t-2 border-gray-200">
                  <h4 className="font-bold text-lg mb-4 text-gray-800 flex items-center gap-2">
                    Detalles por Empaque
                  </h4>
                  <div className="overflow-x-auto rounded-xl border-2 border-gray-200">
                    <table className="w-full">
                      <thead className="bg-gradient-to-r from-gray-100 to-gray-200">
                        <tr>
                          <th className="px-4 py-3 text-left text-sm font-bold text-gray-700">Empaque</th>
                          <th className="px-4 py-3 text-center text-sm font-bold text-gray-700">Cantidad</th>
                          <th className="px-4 py-3 text-center text-sm font-bold text-gray-700">Volumen</th>
                          <th className="px-4 py-3 text-center text-sm font-bold text-gray-700">Peso</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white">
                        {detalles[aforo.id].map((det, idx) => (
                          <tr key={`detalle-${det.id}-${idx}`} className="border-t border-gray-200 hover:bg-gray-50 transition-colors">
                            <td className="px-4 py-3 font-medium text-gray-800">{det.tipo_empaque}</td>
                            <td className="px-4 py-3 text-center text-gray-700">{det.cantidad_empaques}</td>
                            <td className="px-4 py-3 text-center text-gray-700">{det.volumen_calculado}</td>
                            <td className="px-4 py-3 text-center text-gray-700">{det.peso_calculado}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VerAforos;