const DetalleEmpaqueCard = ({ 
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
    <div className="bg-white p-4 rounded-lg border-2 border-gray-200 hover:border-blue-300 transition">
      {/* Header */}
      <div className="flex justify-between items-start mb-3">
        <span className="text-sm font-semibold text-gray-500">Empaque #{index + 1}</span>
        <button
          onClick={() => onRemove(index)}
          className="text-red-500 hover:text-red-700 transition p-1 hover:bg-red-50 rounded"
        >
          <Trash2 size={18} />
        </button>
      </div>

      {/* Selector */}
      <div className="mb-3">
        <label className="text-xs font-semibold text-gray-700 block mb-1">
          Tipo de Empaque
        </label>
        <select
          className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          value={detalle.empaque_id}
          onChange={e => onUpdate(index, 'empaque_id', e.target.value)}
        >
          <option value="">-- Seleccionar --</option>
          {tiposEmpaque.map(te => (
            <option key={te.id} value={te.id}>
              {te.tipo} - {te.caracteristicas}
            </option>
          ))}
        </select>
      </div>

      {/* Detalles del empaque */}
      {empaque && (
        <div className="bg-blue-50 p-3 rounded-lg mb-3 border border-blue-200">
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div>
              <span className="text-xs text-gray-600">Tipo:</span>
              <p className="font-medium">{empaque.tipo}</p>
            </div>
            <div>
              <span className="text-xs text-gray-600">Tamaño:</span>
              <p className="font-medium">{empaque.caracteristicas}</p>
            </div>
            <div>
              <span className="text-xs text-gray-600">Capacidad:</span>
              <p className="font-medium text-blue-600">{empaque.capacidad_m3} m³</p>
            </div>
            <div>
              <span className="text-xs text-gray-600">Peso Unit.:</span>
              <p className="font-medium text-green-600">{empaque.peso_unitario_kg} kg</p>
            </div>
          </div>
        </div>
      )}

      {/* Cantidad y totales */}
      <div className="grid grid-cols-3 gap-3">
        <div>
          <label className="text-xs font-semibold text-gray-700 block mb-1">
            Cantidad
          </label>
          <input
            type="number"
            min="1"
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            value={detalle.cantidad_empaques}
            onChange={e => onUpdate(index, 'cantidad_empaques', parseInt(e.target.value) || 1)}
          />
        </div>
        <div className="text-center">
          <label className="text-xs font-semibold text-gray-700 block mb-1">
            Total Vol.
          </label>
          <p className="text-lg font-bold text-blue-700 bg-blue-50 p-2 rounded">
            {volumen}
          </p>
          <span className="text-xs text-gray-500">m³</span>
        </div>
        <div className="text-center">
          <label className="text-xs font-semibold text-gray-700 block mb-1">
            Total Peso
          </label>
          <p className="text-lg font-bold text-green-700 bg-green-50 p-2 rounded">
            {peso}
          </p>
          <span className="text-xs text-gray-500">kg</span>
        </div>
      </div>
    </div>
  );
};

export { DetalleEmpaqueCard };