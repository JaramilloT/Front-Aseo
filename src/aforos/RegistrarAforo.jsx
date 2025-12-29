import React, { useState, useEffect } from 'react';
import { ArrowLeft, Save } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getColoresRutas, getZonasRutas } from '../service/zonaRutaService';
import { getTiposEmpaque } from '../service/tipoEmpaqueService';
import { crearAforo } from '../service/aforoService';
import FiltroZonas from './FiltroZonas';
import InfoZonaSeleccionada from './InfoZonaSeleccionada';
import DatosAforo from './DatosAforo';
import ListaDetallesEmpaques from './ListaDetallesEmpaques';
import TotalesAforo from './TotalesAforo';

export default function RegistrarAforo() {
  const navigate = useNavigate();

  const [colores, setColores] = useState([]);
  const [todasLasZonas, setTodasLasZonas] = useState([]);
  const [zonasFiltradas, setZonasFiltradas] = useState([]);
  const [tiposEmpaque, setTiposEmpaque] = useState([]);

  const [filtroColor, setFiltroColor] = useState('');
  const [zonaSeleccionada, setZonaSeleccionada] = useState(null);
  const [tipoAforo, setTipoAforo] = useState('ordinario');
  const [observaciones, setObservaciones] = useState('');
  const [nombreAforador, setNombreAforador] = useState('');

  const [detalles, setDetalles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingDatos, setLoadingDatos] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    setLoadingDatos(true);
    setError('');
    
    try {
      const [resColores, resZonas, resEmpaques] = await Promise.all([
        getColoresRutas(),
        getZonasRutas(),
        getTiposEmpaque()
      ]);

      // Procesar colores
      if (resColores.success && Array.isArray(resColores.data)) {
        setColores(resColores.data);
      } else if (Array.isArray(resColores)) {
        setColores(resColores);
      } else {
        setColores([]);
      }

      // Procesar zonas
      if (resZonas.success && Array.isArray(resZonas.data)) {
        setTodasLasZonas(resZonas.data);
        setZonasFiltradas(resZonas.data);
      } else if (Array.isArray(resZonas)) {
        setTodasLasZonas(resZonas);
        setZonasFiltradas(resZonas);
      } else {
        setTodasLasZonas([]);
        setZonasFiltradas([]);
      }

      // Procesar empaques
      if (resEmpaques.success && Array.isArray(resEmpaques.data)) {
        setTiposEmpaque(resEmpaques.data);
      } else if (Array.isArray(resEmpaques)) {
        setTiposEmpaque(resEmpaques);
      } else {
        setTiposEmpaque([]);
      }
    } catch (err) {
      console.error('Error cargando datos:', err);
      setError('Error al cargar datos iniciales');
    } finally {
      setLoadingDatos(false);
    }
  };

  // Filtrar zonas cuando cambia el color
  useEffect(() => {
    if (filtroColor === '') {
      setZonasFiltradas(todasLasZonas);
    } else {
      const filtradas = todasLasZonas.filter(
        zona => zona.color_ruta.toLowerCase() === filtroColor.toLowerCase()
      );
      setZonasFiltradas(filtradas);
    }
    setZonaSeleccionada(null);
  }, [filtroColor, todasLasZonas]);

  const handleZonaChange = (zonaId) => {
    const zona = zonasFiltradas.find(z => z.id === parseInt(zonaId));
    setZonaSeleccionada(zona);
  };

  const agregarDetalle = () => {
    setDetalles([...detalles, { empaque_id: '', cantidad_empaques: 1 }]);
  };

  const actualizarDetalle = (index, field, value) => {
    const nuevosDetalles = [...detalles];
    nuevosDetalles[index][field] = value;
    setDetalles(nuevosDetalles);
  };

  const eliminarDetalle = (index) => {
    setDetalles(detalles.filter((_, i) => i !== index));
  };

  const calcularTotales = () => {
    let totalVolumen = 0;
    let totalPeso = 0;

    detalles.forEach(det => {
      if (det.empaque_id && det.cantidad_empaques) {
        const empaque = tiposEmpaque.find(e => e.id === parseInt(det.empaque_id));
        if (empaque) {
          totalVolumen += det.cantidad_empaques * empaque.capacidad_m3;
          totalPeso += det.cantidad_empaques * empaque.peso_unitario_kg;
        }
      }
    });

    return { 
      totalVolumen: totalVolumen.toFixed(3),
      totalPeso: totalPeso.toFixed(3)
    };
  };

  const handleSubmit = async () => {
    if (!zonaSeleccionada) {
      return alert('Debes seleccionar una zona');
    }

    if (detalles.length === 0) {
      return alert('Debes agregar al menos un tipo de empaque');
    }

    const detallesValidos = detalles.filter(d => d.empaque_id && d.cantidad_empaques > 0);

    if (detallesValidos.length === 0) {
      return alert('Completa los datos de los empaques');
    }

    setLoading(true);

    const now = new Date();
    const payload = {
      fecha: now.toISOString().split('T')[0],
      hora: now.toTimeString().split(' ')[0],
      tipo_aforo: tipoAforo,
      zona_ruta_id: zonaSeleccionada.id,
      observaciones: observaciones || null,
      nombre_aforador: nombreAforador || null,
      detalles: detallesValidos
    };

    const res = await crearAforo(payload);
    setLoading(false);

    if (!res.success) {
      return alert(`Error: ${res.error}`);
    }

    alert('Aforo registrado correctamente');
    
    // Limpiar formulario
    setZonaSeleccionada(null);
    setFiltroColor('');
    setDetalles([]);
    setObservaciones('');
    setNombreAforador('');
  };

  if (loadingDatos) {
    return (
      <div className="max-w-6xl mx-auto p-6">
        <div className="bg-white p-6 rounded-xl shadow border text-center">
          <p className="text-gray-600">Cargando datos...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-6xl mx-auto p-6">
        <div className="bg-red-50 p-6 rounded-xl border border-red-200">
          <p className="text-red-600">{error}</p>
          <button
            onClick={cargarDatos}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  const totales = calcularTotales();

  return (
    <div className="max-w-6xl mx-auto p-6">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 mb-4 text-gray-600 hover:text-gray-800 transition"
      >
        <ArrowLeft size={20} /> Volver
      </button>

      <div className="bg-white p-6 rounded-xl shadow-lg border">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">
          Registrar Aforo
        </h1>

        <FiltroZonas
          colores={colores}
          filtroColor={filtroColor}
          setFiltroColor={setFiltroColor}
          zonasFiltradas={zonasFiltradas}
          zonaSeleccionada={zonaSeleccionada}
          onZonaChange={handleZonaChange}
        />

        <InfoZonaSeleccionada zona={zonaSeleccionada} />

        <DatosAforo
          tipoAforo={tipoAforo}
          setTipoAforo={setTipoAforo}
          nombreAforador={nombreAforador}
          setNombreAforador={setNombreAforador}
          observaciones={observaciones}
          setObservaciones={setObservaciones}
        />

        <ListaDetallesEmpaques
          detalles={detalles}
          tiposEmpaque={tiposEmpaque}
          onAgregar={agregarDetalle}
          onActualizar={actualizarDetalle}
          onEliminar={eliminarDetalle}
        />

        {detalles.length > 0 && (
          <TotalesAforo
            totalVolumen={totales.totalVolumen}
            totalPeso={totales.totalPeso}
          />
        )}

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition text-lg font-semibold"
        >
          <Save size={20} />
          {loading ? 'Guardando...' : 'Registrar Aforo'}
        </button>
      </div>
    </div>
  );
}