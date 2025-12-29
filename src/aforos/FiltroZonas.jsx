import React from 'react';

const FiltroZonas = ({ 
  colores, 
  filtroColor, 
  setFiltroColor, 
  zonasFiltradas, 
  zonaSeleccionada, 
  onZonaChange 
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
      <div>
        <label className="block font-semibold mb-2 text-gray-700">
          Filtrar por Color de Ruta
        </label>
        <select
          className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          value={filtroColor}
          onChange={e => setFiltroColor(e.target.value)}
        >
          <option value="">Todos los colores</option>
          {colores.map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block font-semibold mb-2 text-gray-700">
          Zona / Establecimiento *
        </label>
        <select
          className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          value={zonaSeleccionada?.id || ''}
          onChange={e => onZonaChange(e.target.value)}
        >
          <option value="">-- Seleccione una zona --</option>
          {zonasFiltradas.map(z => (
            <option key={z.id} value={z.id}>
              {z.nombre_zona} ({z.color_ruta})
            </option>
          ))}
        </select>
        <p className="text-sm text-gray-500 mt-1">
          {filtroColor 
            ? `Mostrando ${zonasFiltradas.length} zonas del color ${filtroColor}` 
            : `${zonasFiltradas.length} zonas disponibles`}
        </p>
      </div>
    </div>
  );
};

export default FiltroZonas;