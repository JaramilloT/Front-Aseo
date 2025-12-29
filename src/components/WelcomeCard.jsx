import React from 'react';
import { CheckCircle } from 'lucide-react';
import { ROLES } from '../Utils/constants';

export const WelcomeCard = ({ usuario }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-6">
      <div className="flex items-start gap-6"> 
        <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
          <CheckCircle className="w-10 h-10 text-white" />
        </div>
        <div className="flex-1">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            ¡Bienvenido, {usuario.nombre}!
          </h2>
          <p className="text-gray-600 text-lg">
            {usuario.rol === ROLES.ASEO
              ? 'Acceso a registro y gestión de aforos del sistema' 
              : 'Acceso a consulta y visualización de aforos'}
          </p>
        </div>
      </div>
    </div>
  );
};