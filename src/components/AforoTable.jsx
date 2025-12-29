import React from 'react';

const EMPAQUES = [
  { tipo: 'Bolsa Domestica', caracteristica: '50 x 75 cm', capacidad: 0.031 },
  { tipo: 'Bolsa Semi-Industrial', caracteristica: '60 x 86 cm', capacidad: 0.05 },
  { tipo: 'Bolsa Industrial', caracteristica: '70 x 120 cm', capacidad: 0.111 },
  { tipo: 'Caneca', caracteristica: '20 gal', capacidad: 0.08 },
  { tipo: 'Caneca', caracteristica: '25 gal', capacidad: 0.1 },
  { tipo: 'Caneca', caracteristica: '35 gal', capacidad: 0.13 },
  { tipo: 'Caneca', caracteristica: '55 gal', capacidad: 0.21 },
  { tipo: 'Caja Estacionaria', caracteristica: '2 yd3', capacidad: 1.53 },
  { tipo: 'Caja Estacionaria', caracteristica: '2.5 yd3', capacidad: 1.91 },
  { tipo: 'Caja Estacionaria', caracteristica: '3 yd3', capacidad: 2.29 },
  { tipo: 'Caja Estacionaria', caracteristica: '4 yd3', capacidad: 3.06 },
  { tipo: 'Caja Estacionaria', caracteristica: '6 yd3', capacidad: 4.59 },
  { tipo: 'Caja Estacionaria', caracteristica: '10 yd3', capacidad: 7.64 },
  { tipo: 'Caja Estacionaria', caracteristica: '15 yd3', capacidad: 11.47 },
  { tipo: 'Caja Estacionaria', caracteristica: '20 yd3', capacidad: 15.3 },
  { tipo: 'Caja Estacionaria', caracteristica: '40 yd3', capacidad: 30.6 }
];

export default function AforoTable({ data, setData }) {

  const handleChange = (index, field, value) => {
    const updated = [...data];
    updated[index][field] = Number(value);
    updated[index].volumen = updated[index].cantidad * updated[index].capacidad;
    setData(updated);
  };

  const totalM3 = data.reduce((sum, r) => sum + (r.volumen || 0), 0);
  const totalKg = data.reduce((sum, r) => sum + (r.peso || 0), 0);

  return (
    <div className="overflow-x-auto mt-8">
      <table className="w-full border text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Tipo de Empaque</th>
            <th className="border p-2">Características</th>
            <th className="border p-2">Capacidad (m³)</th>
            <th className="border p-2"># Empaques</th>
            <th className="border p-2">Volumen (m³)</th>
            <th className="border p-2">Peso (kg)</th>
          </tr>
        </thead>

        <tbody>
          {EMPAQUES.map((e, i) => (
            <tr key={i}>
              <td className="border p-2">{e.tipo}</td>
              <td className="border p-2">{e.caracteristica}</td>
              <td className="border p-2 text-center">{e.capacidad}</td>

              <td className="border p-2">
                <input
                  type="number"
                  min="0"
                  className="w-full border rounded p-1"
                  value={data[i]?.cantidad || ''}
                  onChange={ev => handleChange(i, 'cantidad', ev.target.value)}
                />
              </td>

              <td className="border p-2 text-center">
                {(data[i]?.volumen || 0).toFixed(2)}
              </td>

              <td className="border p-2">
                <input
                  type="number"
                  min="0"
                  className="w-full border rounded p-1"
                  value={data[i]?.peso || ''}
                  onChange={ev => handleChange(i, 'peso', ev.target.value)}
                />
              </td>
            </tr>
          ))}
        </tbody>

        <tfoot className="bg-gray-100 font-semibold">
          <tr>
            <td colSpan="4" className="border p-2 text-right">TOTAL</td>
            <td className="border p-2 text-center">{totalM3.toFixed(2)}</td>
            <td className="border p-2 text-center">{totalKg.toFixed(2)}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
