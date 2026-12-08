import { api } from './api';

export const ESTADOS_PEDIDO = ['PENDIENTE', 'PAGADO', 'ENVIADO', 'ENTREGADO', 'CANCELADO'];

// Color del badge según el estado (clases de Bootstrap)
export function colorEstado(estado) {
  switch (estado) {
    case 'PENDIENTE':
      return 'bg-warning text-dark';
    case 'PAGADO':
      return 'bg-info text-dark';
    case 'ENVIADO':
      return 'bg-primary';
    case 'ENTREGADO':
      return 'bg-success';
    case 'CANCELADO':
      return 'bg-secondary';
    default:
      return 'bg-light text-dark';
  }
}

export function formatearFecha(fechaIso) {
  return fechaIso ? new Date(fechaIso).toLocaleString('es-CL') : '';
}

export const pedidoService = {
  // Cliente: crear pedido (solo producto + cantidad; el backend calcula todo)
  async crear(carrito) {
    const body = {
      detalles: carrito.map((item) => ({
        producto: { id: item.product.id },
        cantidad: item.cantidad
      }))
    };
    return api.post('/api/pedidos', body);
  },

  // Cliente: sus propios pedidos (el backend identifica al usuario por el token)
  async misPedidos() {
    const pedidos = await api.get('/api/pedidos/mis-pedidos');
    return [...pedidos].sort((a, b) => b.id - a.id);
  },

  // ADMIN: todos los pedidos
  async listarTodos() {
    const pedidos = await api.get('/api/pedidos');
    return [...pedidos].sort((a, b) => b.id - a.id);
  },

  // ADMIN: cambiar estado
  async cambiarEstado(id, estado) {
    return api.put(`/api/pedidos/${id}`, { estado });
  }
};