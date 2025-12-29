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
    <div className="grid grid-cols-12 gap-3 items-center bg-gray-50 p-3 rounded-lg border border-gray-200">
      <select
        className="col-span-5 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
        value={detalle.empaque_id}
        onChange={e => onUpdate(index, 'empaque_id', e.target.value)}
      >
        <option value="">-- Seleccione empaque --</option>
        {tiposEmpaque.map(te => (
          <option key={te.id} value={te.id}>
            {te.tipo} - {te.caracteristicas} ({te.capacidad_m3} m³)
          </option>
        ))}
      </select>

      <input
        type="number"
        min="1"
        className="col-span-2 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
        placeholder="Cant."
        value={detalle.cantidad_empaques}
        onChange={e => onUpdate(index, 'cantidad_empaques', parseInt(e.target.value) || 1)}
      />

      <div className="col-span-2 text-center font-semibold text-blue-700">
        {volumen} m³
      </div>

      <div className="col-span-2 text-center font-semibold text-green-700">
        {peso} kg
      </div>

      <button
        onClick={() => onRemove(index)}
        className="col-span-1 flex justify-center text-red-600 hover:text-red-800 transition"
      >
        <Trash2 size={20} />
      </button>
    </div>
  );
};

export default DetalleEmpaqueRow;