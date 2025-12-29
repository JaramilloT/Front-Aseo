import React from 'react';

const DatosAforo = ({ 
  tipoAforo, 
  setTipoAforo, 
  nombreAforador, 
  setNombreAforador, 
  observaciones, 
  setObservaciones 
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div>
        <label className="block font-semibold mb-2 text-gray-700">
          Tipo de Aforo
        </label>
        <select
          className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          value={tipoAforo}
          onChange={e => setTipoAforo(e.target.value)}
        >
          <option value="ordinario">Ordinario</option>
          <option value="extraordinario">Extraordinario</option>
          <option value="permanente">Permanente</option>
        </select>
      </div>

      <div>
        <label className="block font-semibold mb-2 text-gray-700">
          Nombre Aforador
        </label>
        <input
          type="text"
          className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          value={nombreAforador}
          onChange={e => setNombreAforador(e.target.value)}
          placeholder="Opcional"
        />
      </div>

      <div>
        <label className="block font-semibold mb-2 text-gray-700">
          Observaciones
        </label>
        <input
          type="text"
          className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          value={observaciones}
          onChange={e => setObservaciones(e.target.value)}
          placeholder="Opcional"
        />
      </div>
    </div>
  );
};

export default DatosAforo;