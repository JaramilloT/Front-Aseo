import React from 'react';
import { Trash2 } from 'lucide-react';

const DetalleEmpaqueRow = ({ 
  detalle, 
  index, 
  tiposEmpaque, 
  onUpdate, 
  onRemove 
}) => {
  const empaque = tiposEmpaque.find(e => e.id === parseInt(detalle.empaque_id));
  
  const volumen = empaque 
    ? (detalle.cantidad_empaques * empaque.capacidad_m3).toFixed(3) 
    : '0.000';
  
  const peso = empaque 
    ? (detalle.cantidad_empaques * empaque.peso_unitario_kg).toFixed(3) 
    : '0.000';

  return (
    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
      {/* Fila principal: Selector y cantidad */}
      <div className="grid grid-cols-12 gap-3 items-center mb-2">
        <select
          className="col-span-6 md:col-span-5 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          value={detalle.empaque_id}
          onChange={e => onUpdate(index, 'empaque_id', e.target.value)}
        >
          <option value="">-- Seleccione tipo de empaque --</option>
          {tiposEmpaque.map(te => (
            <option key={te.id} value={te.id}>
              {te.tipo} - {te.caracteristicas}
            </option>
          ))}
        </select>

        <div className="col-span-4 md:col-span-2">
          <label className="text-xs text-gray-600 block mb-1">Cantidad</label>
          <input
            type="number"
            min="1"
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="Cant."
            value={detalle.cantidad_empaques}
            onChange={e => onUpdate(index, 'cantidad_empaques', parseInt(e.target.value) || 1)}
          />
        </div>

        <div className="col-span-2 md:col-span-2 text-center">
          <label className="text-xs text-gray-600 block mb-1">Volumen</label>
          <p className="font-semibold text-blue-700">{volumen} m³</p>
        </div>

        <div className="col-span-2 md:col-span-2 text-center">
          <label className="text-xs text-gray-600 block mb-1">Peso Est.</label>
          <p className="font-semibold text-green-700">{peso} kg</p>
        </div>

        <button
          onClick={() => onRemove(index)}
          className="col-span-2 md:col-span-1 flex justify-center items-center text-red-600 hover:text-red-800 transition"
          title="Eliminar"
        >
          <Trash2 size={20} />
        </button>
      </div>

      {/* Información detallada del empaque seleccionado */}
      {empaque && (
        <div className="mt-2 pt-2 border-t border-gray-200">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
            <div className="bg-white p-2 rounded">
              <span className="text-gray-500 text-xs">Tipo:</span>
              <p className="font-medium text-gray-800">{empaque.tipo}</p>
            </div>
            <div className="bg-white p-2 rounded">
              <span className="text-gray-500 text-xs">Tamaño:</span>
              <p className="font-medium text-gray-800">{empaque.caracteristicas}</p>
            </div>
            <div className="bg-white p-2 rounded">
              <span className="text-gray-500 text-xs">Cap. Unit.:</span>
              <p className="font-medium text-blue-600">{empaque.capacidad_m3} m³</p>
            </div>
            <div className="bg-white p-2 rounded">
              <span className="text-gray-500 text-xs">Peso Unit.:</span>
              <p className="font-medium text-green-600">{empaque.peso_unitario_kg} kg</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DetalleEmpaqueRow;