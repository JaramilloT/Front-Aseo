import React from 'react';
import { Package } from 'lucide-react';
import { ROLES } from '../Utils/constants';
import { useNavigate } from 'react-router-dom';

export const QuickActionsCard = ({ usuario }) => {
  const navigate = useNavigate();
  const isAseo = usuario.rol === ROLES.ASEO;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Acciones Rápidas
      </h3>

      {isAseo ? (
        <div className="space-y-4">
          {/* Registrar Aforo */}
          <button
            onClick={() => navigate('/registrar-aforo')}
            className="w-full bg-blue-600 text-white py-4 px-6 rounded-xl hover:bg-blue-700 transition-all shadow-sm hover:shadow-md font-semibold text-lg flex items-center justify-center gap-3"
          >
            <Package className="w-6 h-6" />
            Registrar Nuevo Aforo
          </button>

          {/* Acciones secundarias */}
          <div className="grid grid-cols-1 gap-3">
            <button
              onClick={() => navigate('/ver-aforos')}
              className="bg-gray-50 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-100 transition-colors font-medium border border-gray-200"
            >
              Mis Aforos
            </button>
          </div>

          {/* Info */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
            <p className="text-sm text-blue-800 font-medium mb-2">
              Información
            </p>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Puedes registrar aforos ordinarios, extraordinarios y permanentes</li>
              <li>• Los datos se guardan automáticamente en el sistema</li>
              <li>• Podrás consultar tus registros en cualquier momento</li>
            </ul>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Ver todos los aforos */}
          <button
            onClick={() => navigate('/ver-aforos')}
            className="w-full bg-purple-600 text-white py-4 px-6 rounded-xl hover:bg-purple-700 transition-all shadow-sm hover:shadow-md font-semibold text-lg flex items-center justify-center gap-3"
          >
            <Package className="w-6 h-6" />
            Ver Todos los Aforos
          </button>

          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mt-6">
            <p className="text-sm text-purple-800 font-medium mb-2">
              Modo Consulta
            </p>
            <ul className="text-sm text-purple-700 space-y-1">
              <li>• Visualiza todos los aforos registrados</li>
              <li>• Filtra por fecha, zona y tipo de aforo</li>
              <li>• Exporta reportes y estadísticas</li>
              <li>• No podrás modificar registros existentes</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};
