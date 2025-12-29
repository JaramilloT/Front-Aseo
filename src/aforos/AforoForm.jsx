import React, { useEffect, useState } from 'react';
import { AforoDetalleRow } from './AforoDetalleRow';
import { getTiposEmpaque } from '../service/tipoEmpaqueService';
import { crearAforo } from '../service/aforoService';

export const AforoForm = () => {
  const [tiposEmpaque, setTiposEmpaque] = useState([]);
  const [detalles, setDetalles] = useState([]);

  const [colores, setColores] = useState([]);
  const [zonas, setZonas] = useState([]);

  const [colorSeleccionado, setColorSeleccionado] = useState('');
  const [zonaRutaId, setZonaRutaId] = useState('');
  const [tipoAforo, setTipoAforo] = useState('ordinario');

  const [loading, setLoading] = useState(false);

  // Tipos de empaque
  useEffect(() => {
    getTiposEmpaque().then(r => r.success && setTiposEmpaque(r.data));
  }, []);

  // Colores
  useEffect(() => {
    fetch('/api/zonas/colores')
      .then(r => r.json())
      .then(setColores);
  }, []);

  // Zonas por color
  useEffect(() => {
    if (!colorSeleccionado) {
      setZonas([]);
      setZonaRutaId('');
      return;
    }

    fetch(`/api/zonas/color/${colorSeleccionado}`)
      .then(r => r.json())
      .then(setZonas);
  }, [colorSeleccionado]);

  const addDetalle = () => {
    setDetalles([
      ...detalles,
      { empaque_id: '', cantidad_empaques: 1 }
    ]);
  };

  const updateDetalle = (index, field, value) => {
    const copy = [...detalles];
    copy[index][field] = value;
    setDetalles(copy);
  };

  const removeDetalle = (index) => {
    setDetalles(detalles.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    if (!zonaRutaId || detalles.length === 0) {
      alert('Seleccione zona y agregue residuos');
      return;
    }

    setLoading(true);

    const payload = {
      zona_ruta_id: zonaRutaId,
      tipo_aforo: tipoAforo,
      detalles: detalles.filter(
        d => d.empaque_id && d.cantidad_empaques > 0
      )
    };

    const res = await crearAforo(payload);
    setLoading(false);

    if (!res.success) {
      alert(res.error);
      return;
    }

    alert('Aforo registrado correctamente');
    setDetalles([]);
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow border max-w-3xl mx-auto">

      <h2 className="text-xl font-bold mb-6">Registrar Aforo</h2>

      <div className="grid grid-cols-2 gap-4 mb-4">

        <select
          className="p-2 border rounded-lg"
          value={tipoAforo}
          onChange={e => setTipoAforo(e.target.value)}
        >
          <option value="ordinario">Ordinario</option>
          <option value="extraordinario">Extraordinario</option>
          <option value="permanente">Permanente</option>
        </select>

        <select
          className="p-2 border rounded-lg"
          value={colorSeleccionado}
          onChange={e => setColorSeleccionado(e.target.value)}
        >
          <option value="">Seleccione color de ruta</option>
          {colores.map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <select
          className="p-2 border rounded-lg col-span-2"
          value={zonaRutaId}
          onChange={e => setZonaRutaId(e.target.value)}
          disabled={!zonas.length}
        >
          <option value="">Seleccione zona / ruta</option>
          {zonas.map(z => (
            <option key={z.id} value={z.id}>
              {z.nombre_zona}
            </option>
          ))}
        </select>

      </div>

      <div className="space-y-3 mb-4">
        {detalles.map((d, i) => (
          <AforoDetalleRow
            key={i}
            detalle={d}
            tiposEmpaque={tiposEmpaque}
            onChange={(f, v) => updateDetalle(i, f, v)}
            onRemove={() => removeDetalle(i)}
          />
        ))}
      </div>

      <div className="flex gap-3">
        <button
          onClick={addDetalle}
          className="px-4 py-2 bg-gray-100 rounded-lg"
        >
          + Agregar residuo
        </button>

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg"
        >
          {loading ? 'Guardando...' : 'Registrar Aforo'}
        </button>
      </div>

    </div>
  );
};
