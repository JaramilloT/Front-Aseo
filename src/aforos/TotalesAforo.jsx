import React from 'react';

const TotalesAforo = ({ totalVolumen, totalPeso }) => {
  return (
    <div className="bg-gradient-to-r from-blue-50 to-green-50 p-4 rounded-lg mb-6 border border-blue-200">
      <div className="flex justify-around items-center">
        <div className="text-center">
          <p className="text-sm text-gray-600 mb-1">Total Volumen</p>
          <p className="text-2xl font-bold text-blue-700">{totalVolumen} m³</p>
        </div>
        <div className="h-12 w-px bg-gray-300"></div>
        <div className="text-center">
          <p className="text-sm text-gray-600 mb-1">Total Peso</p>
          <p className="text-2xl font-bold text-green-700">{totalPeso} kg</p>
        </div>
      </div>
    </div>
  );
};

export default TotalesAforo;