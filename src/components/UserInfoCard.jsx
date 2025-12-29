import React from 'react';
import { User, Mail, Shield } from 'lucide-react';
import { ROLES } from '../Utils/constants';

export const UserInfoCard = ({ usuario }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
        <User className="w-5 h-5 text-blue-600" />
        Información de Usuario
      </h3>
      <div className="space-y-4">
        <div>
          <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
            Nombre
          </label>
          <p className="text-gray-900 font-medium mt-1">{usuario.nombre}</p>
        </div>
        
        <div>
          <label className="text-xs font-medium text-gray-500 uppercase tracking-wider flex items-center gap-1">
            <Mail className="w-3 h-3" />
            Email
          </label>
          <p className="text-gray-900 font-medium mt-1 text-sm break-all">{usuario.email}</p>
        </div>
        
        <div>
          <label className="text-xs font-medium text-gray-500 uppercase tracking-wider flex items-center gap-1">
            <Shield className="w-3 h-3" />
            Rol
          </label>
          <div className="mt-2">
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${
              usuario.rol === ROLES.ASEO
                ? 'bg-blue-100 text-blue-700' 
                : 'bg-purple-100 text-purple-700'
            }`}>
              {usuario.rol === ROLES.ASEO ? 'Personal de Aseo' : 'Administrativa'}
            </span>
          </div>
        </div>
        
        <div>
          <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
            Estado
          </label>
          <div className="mt-2">
            <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold ${
              usuario.activo 
                ? 'bg-green-100 text-green-700' 
                : 'bg-red-100 text-red-700'
            }`}>
              <span className={`w-2 h-2 rounded-full ${usuario.activo ? 'bg-green-500' : 'bg-red-500'}`}></span>
              {usuario.activo ? 'Activo' : 'Inactivo'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};