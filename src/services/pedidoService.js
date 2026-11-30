import { api } from './api';

export const pedidoService = {
  // Envía solo producto + cantidad. Precios, total y stock los maneja el backend.
  async crear(carrito) {
    const body = {
      detalles: carrito.map((item) => ({
        producto: { id: item.product.id },
        cantidad: item.cantidad
      }))
    };
    return api.post('/api/pedidos', body);
  },

  async misPedidos() {
    return api.get('/api/pedidos/mis-pedidos');
  }
};