import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { pedidoService, colorEstado, formatearFecha } from '../services/pedidoService';

export default function MisPedidos() {
  const { currentUser, formatPrice } = useData();
  const [pedidos, setPedidos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    pedidoService
      .misPedidos()
      .then(setPedidos)
      .catch((err) => setError(err.message))
      .finally(() => setCargando(false));
  }, []);

  return (
    <main>
      <h2 className="mb-1">Mis pedidos</h2>
      <p className="text-muted">Historial de compras de {currentUser.nombre}.</p>

      {error && <div className="alert alert-danger">{error}</div>}

      {cargando ? (
        <p className="text-muted">Cargando tus pedidos...</p>
      ) : pedidos.length === 0 ? (
        <div className="alert alert-info text-center">
          Todavía no has realizado compras.{' '}
          <Link to="/productos">Ir a la tienda</Link>
        </div>
      ) : (
        pedidos.map((p) => (
          <div key={p.id} className="bg-white border rounded p-3 mb-3">
            <div className="d-flex justify-content-between align-items-center border-bottom pb-2 mb-2">
              <div>
                <strong>Pedido #{p.id}</strong>
                <span className="text-muted small ms-2">{formatearFecha(p.fecha)}</span>
              </div>
              <span className={`badge ${colorEstado(p.estado)}`}>{p.estado}</span>
            </div>

            <table className="table table-sm mb-2">
              <thead>
                <tr>
                  <th>Producto</th>
                  <th>Precio</th>
                  <th>Cantidad</th>
                  <th className="text-end">Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {p.detalles?.map((d) => (
                  <tr key={d.id}>
                    <td>{d.producto?.nombre}</td>
                    <td>{formatPrice(d.precioUnitario)}</td>
                    <td>{d.cantidad}</td>
                    <td className="text-end">{formatPrice(d.subtotal)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="text-end">
              Total: <strong className="text-success">{formatPrice(p.total)}</strong>
            </div>
          </div>
        ))
      )}
    </main>
  );
}