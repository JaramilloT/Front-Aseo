export default function DetalleEmpaques({ detalle, setDetalle }) {

  const handleCantidadChange = (index, value) => {
    const copia = [...detalle];
    copia[index].cantidad = value;
    setDetalle(copia);
  };

  return (
    <table className="w-full border mt-6 text-sm">
      <thead className="bg-gray-100">
        <tr>
          <th>Tipo</th>
          <th>Características</th>
          <th>Capacidad (m³)</th>
          <th># Empaques</th>
          <th>Volumen (m³)</th>
        </tr>
      </thead>

      <tbody>
        {detalle.map((item, index) => (
          <tr key={item.id} className="border-t">
            <td>{item.nombre}</td>
            <td>{item.desc}</td>
            <td>{item.capacidad}</td>

            <td>
              <input
                type="number"
                min="0"
                value={item.cantidad}
                onChange={e => handleCantidadChange(index, e.target.value)}
                className="w-20 border p-1"
              />
            </td>

            <td>
              {(item.cantidad || 0) * item.capacidad}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
