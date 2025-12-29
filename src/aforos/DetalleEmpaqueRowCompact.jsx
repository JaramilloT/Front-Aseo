const DetalleEmpaqueRowCompact = ({ 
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
    <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
      <div className="grid grid-cols-12 gap-3 items-center">
        {/* Selector con información completa */}
        <select
          className="col-span-12 md:col-span-6 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
          value={detalle.empaque_id}
          onChange={e => onUpdate(index, 'empaque_id', e.target.value)}
        >
          <option value="">-- Seleccione empaque --</option>
          {tiposEmpaque.map(te => (
            <option key={te.id} value={te.id}>
              {te.tipo} | {te.caracteristicas} | {te.capacidad_m3}m³ | {te.peso_unitario_kg}kg
            </option>
          ))}
        </select>

        {/* Cantidad */}
        <div className="col-span-4 md:col-span-2">
          <input
            type="number"
            min="1"
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="Cantidad"
            value={detalle.cantidad_empaques}
            onChange={e => onUpdate(index, 'cantidad_empaques', parseInt(e.target.value) || 1)}
          />
        </div>

        {/* Totales */}
        <div className="col-span-3 md:col-span-2 text-center">
          <span className="text-xs text-gray-500">Volumen</span>
          <p className="font-semibold text-blue-700 text-sm">{volumen} m³</p>
        </div>

        <div className="col-span-3 md:col-span-1 text-center">
          <span className="text-xs text-gray-500">Peso</span>
          <p className="font-semibold text-green-700 text-sm">{peso} kg</p>
        </div>

        {/* Botón eliminar */}
        <button
          onClick={() => onRemove(index)}
          className="col-span-2 md:col-span-1 flex justify-center text-red-600 hover:text-red-800 transition"
        >
          <Trash2 size={18} />
        </button>
      </div>

      {/* Info adicional cuando se selecciona un empaque */}
      {empaque && (
        <div className="mt-2 pt-2 border-t border-gray-200 text-xs text-gray-600">
          <span className="font-medium">{empaque.tipo}</span> - 
          <span className="ml-1">{empaque.caracteristicas}</span> - 
          <span className="ml-1 text-blue-600">{empaque.capacidad_m3} m³/unidad</span> - 
          <span className="ml-1 text-green-600">{empaque.peso_unitario_kg} kg/unidad</span>
        </div>
      )}
    </div>
  );
};

export { DetalleEmpaqueRowCompact };