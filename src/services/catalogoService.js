import { api } from './api';

/**
 * Traduce un producto del formato del backend al formato que usan las páginas.
 * Backend:  { imagenUrl, categoria: { id, nombre } }
 * Frontend: { imagen, categoria: "nombre", categoriaId: id }
 */
export function adaptarProducto(p) {
  return {
    ...p,
    imagen: p.imagenUrl,
    categoria: p.categoria?.nombre || 'Sin categoría',
    categoriaId: p.categoria?.id ?? null
  };
}

export const catalogoService = {
  async listarProductos() {
    const productos = await api.get('/api/productos');
    return productos.map(adaptarProducto);
  },

  async listarCategorias() {
    return api.get('/api/categorias');
  }
};