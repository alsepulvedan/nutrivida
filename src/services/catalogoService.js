import { api } from './api';

/**
 * Backend -> Frontend
 * { imagenUrl, categoria: { id, nombre } }  ->  { imagen, categoria: "nombre", categoriaId: id }
 */
export function adaptarProducto(p) {
  return {
    ...p,
    imagen: p.imagenUrl,
    categoria: p.categoria?.nombre || 'Sin categoría',
    categoriaId: p.categoria?.id ?? null
  };
}

/**
 * Formulario del panel -> Backend
 * Convierte textos a números y arma la categoría como { id }.
 */
function aFormatoBackend(form) {
  return {
    nombre: form.nombre.trim(),
    descripcion: form.descripcion.trim(),
    precio: Number(form.precio),
    stock: Number(form.stock),
    stockCritico: Number(form.stockCritico),
    imagenUrl: form.imagenUrl,
    enOferta: Boolean(form.enOferta),
    descuento: form.enOferta ? Number(form.descuento) : 0,
    categoria: { id: Number(form.categoriaId) }
  };
}

export const catalogoService = {
  async listarProductos() {
    const productos = await api.get('/api/productos');
    return productos.map(adaptarProducto);
  },

  async listarCategorias() {
    return api.get('/api/categorias');
  },

  // --- Solo ADMIN (el backend lo exige con el token) ---
  async crearProducto(form) {
    const creado = await api.post('/api/productos', aFormatoBackend(form));
    return adaptarProducto(creado);
  },

  async actualizarProducto(id, form) {
    const actualizado = await api.put(`/api/productos/${id}`, aFormatoBackend(form));
    return adaptarProducto(actualizado);
  },

  async eliminarProducto(id) {
    return api.delete(`/api/productos/${id}`);
  }
};