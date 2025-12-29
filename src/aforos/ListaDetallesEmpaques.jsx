import React from 'react';
import { Plus } from 'lucide-react';
import DetalleEmpaqueRow from './DetalleEmpaqueRow';

const ListaDetallesEmpaques = ({ 
  detalles, 
  tiposEmpaque, 
  onAgregar, 
  onActualizar, 
  onEliminar 
}) => {
  return (
    <div className="mb-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800">
          Tipos de Empaque
        </h3>
        <button
          onClick={onAgregar}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
        >
          <Plus size={18} /> Agregar Empaque
        </button>
      </div>

      {detalles.length === 0 ? (
        <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
          <p className="text-gray-500">No hay empaques agregados</p>
          <p className="text-sm text-gray-400 mt-1">
            Haz clic en "Agregar Empaque" para comenzar
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {detalles.map((det, i) => (
            <DetalleEmpaqueRow
              key={i}
              detalle={det}
              index={i}
              tiposEmpaque={tiposEmpaque}
              onUpdate={onActualizar}
              onRemove={onEliminar}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ListaDetallesEmpaques;
