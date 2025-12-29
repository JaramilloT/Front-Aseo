import React from 'react';

const InfoZonaSeleccionada = ({ zona }) => {
  if (!zona) return null;

  return (
    <div className="bg-blue-50 p-4 rounded-lg mb-6 border border-blue-200">
      <p className="mb-1">
        <strong>Zona:</strong> {zona.nombre_zona}
      </p>
      <p className="mb-1">
        <strong>Color:</strong>{' '}
        <span className="px-2 py-1 bg-blue-600 text-white rounded text-sm">
          {zona.color_ruta}
        </span>
      </p>
      {zona.direccion && (
        <p><strong>Dirección:</strong> {zona.direccion}</p>
      )}
    </div>
  );
};

export default InfoZonaSeleccionada;