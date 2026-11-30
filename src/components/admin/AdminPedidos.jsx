import React, { useCallback, useEffect, useState } from 'react';
import { useData } from '../../context/DataContext';
import {
  pedidoService,
  ESTADOS_PEDIDO,
  colorEstado,
  formatearFecha
} from '../../services/pedidoService';
import { usuarioService } from '../../services/usuarioService';

export default function AdminPedidos() {
  const { formatPrice } = useData();
  const [pedidos, setPedidos] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [mensaje, setMensaje] = useState('');

  const cargar = useCallback(async () => {
    setCargando(true);
    setError('');
    try {
      const [listaPedidos, listaUsuarios] = await Promise.all([
        pedidoService.listarTodos(),
        usuarioService.listar()
      ]);
      setPedidos(listaPedidos);
      setUsuarios(listaUsuarios);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar]);

  const nombreCliente = (usuarioId) => {
    const u = usuarios.find((x) => x.id === usuarioId);
    return u ? `${u.nombre} ${u.apellidos || ''} (${u.correo})` : `Usuario #${usuarioId}`;
  };

  const handleCambiarEstado = async (pedido, nuevoEstado) => {
    setError('');
    setMensaje('');
    try {
      const actualizado = await pedidoService.cambiarEstado(pedido.id, nuevoEstado);
      setPedidos((prev) =>
        prev.map((p) => (p.id === pedido.id ? { ...p, estado: actualizado.estado } : p))
      );
      setMensaje(`Pedido #${pedido.id} ahora está ${actualizado.estado}.`);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="bg-white p-3 border rounded mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="mb-0">Pedidos ({pedidos.length})</h4>
        <button type="button" className="btn btn-sm btn-outline-secondary" onClick={cargar}>
          Actualizar
        </button>
      </div>

      {mensaje && <div className="alert alert-success">{mensaje}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      {cargando ? (
        <p className="text-muted">Cargando pedidos...</p>
      ) : pedidos.length === 0 ? (
        <p className="text-muted">Todavía no hay pedidos.</p>
      ) : (
        <div className="table-responsive">
          <table className="table align-middle">
            <thead>
              <tr>
                <th>#</th>
                <th>Fecha</th>
                <th>Cliente</th>
                <th>Productos</th>
                <th>Total</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {pedidos.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td className="small">{formatearFecha(p.fecha)}</td>
                  <td className="small">{nombreCliente(p.usuarioId)}</td>
                  <td className="small">
                    {p.detalles?.map((d) => (
                      <div key={d.id}>
                        {d.cantidad} × {d.producto?.nombre}
                      </div>
                    ))}
                  </td>
                  <td>{formatPrice(p.total)}</td>
                  <td>
                    <span className={`badge ${colorEstado(p.estado)} mb-1`}>{p.estado}</span>
                    <select
                      className="form-select form-select-sm"
                      aria-label={`Cambiar estado del pedido ${p.id}`}
                      value={p.estado}
                      onChange={(e) => handleCambiarEstado(p, e.target.value)}
                    >
                      {ESTADOS_PEDIDO.map((estado) => (
                        <option key={estado} value={estado}>
                          {estado}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}