import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import AdminPedidos from '../components/admin/AdminPedidos';
import AdminUsuarios from '../components/admin/AdminUsuarios';

const IMAGENES = [
  '/assets/img/producto1.jpg',
  '/assets/img/producto2.jpg',
  '/assets/img/producto3.jpg',
  '/assets/img/producto4.jpg'
];

const FORM_VACIO = {
  nombre: '',
  descripcion: '',
  precio: '',
  stock: '',
  stockCritico: 5,
  imagenUrl: IMAGENES[0],
  categoriaId: '',
  enOferta: false,
  descuento: 0
};

export default function Admin() {
  const {
    currentUser,
    products,
    categories,
    errorCatalogo,
    getCriticalProducts,
    addProduct,
    editProduct,
    removeProduct,
    formatPrice
  } = useData();

  const [form, setForm] = useState(FORM_VACIO);
  const [editandoId, setEditandoId] = useState(null);
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');
  const [guardando, setGuardando] = useState(false);

  const criticos = getCriticalProducts();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const limpiarFormulario = () => {
    setForm(FORM_VACIO);
    setEditandoId(null);
  };

  const handleEditar = (p) => {
    setEditandoId(p.id);
    setForm({
      nombre: p.nombre,
      descripcion: p.descripcion || '',
      precio: p.precio,
      stock: p.stock,
      stockCritico: p.stockCritico ?? 5,
      imagenUrl: p.imagenUrl || IMAGENES[0],
      categoriaId: p.categoriaId ?? '',
      enOferta: Boolean(p.enOferta),
      descuento: p.descuento ?? 0
    });
    setMensaje('');
    setError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje('');
    setError('');

    if (!form.categoriaId) {
      setError('Selecciona una categoría.');
      return;
    }

    setGuardando(true);
    try {
      if (editandoId) {
        await editProduct(editandoId, form);
        setMensaje('Producto actualizado correctamente.');
      } else {
        await addProduct(form);
        setMensaje('Producto creado correctamente.');
      }
      limpiarFormulario();
    } catch (err) {
      setError(err.message);
    } finally {
      setGuardando(false);
    }
  };

  const handleEliminar = async (p) => {
    if (!window.confirm(`¿Eliminar "${p.nombre}"? Esta acción no se puede deshacer.`)) return;
    setMensaje('');
    setError('');
    try {
      await removeProduct(p.id);
      setMensaje(`"${p.nombre}" fue eliminado.`);
      if (editandoId === p.id) limpiarFormulario();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main>
      <h2 className="mb-1">Panel de Administración</h2>
      <p className="text-muted">
        Bienvenido, {currentUser.nombre}. Rol: {currentUser.rol.toUpperCase()}
      </p>

      {errorCatalogo && (
        <div className="alert alert-danger">No se pudo cargar el catálogo: {errorCatalogo}</div>
      )}

      {/* Resumen */}
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="p-3 bg-white border rounded text-center">
            <div className="fs-2 fw-bold">{products.length}</div>
            <div className="text-muted">Productos</div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="p-3 bg-white border rounded text-center">
            <div className="fs-2 fw-bold">{categories.length}</div>
            <div className="text-muted">Categorías</div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="p-3 bg-white border rounded text-center">
            <div className="fs-2 fw-bold text-danger">{criticos.length}</div>
            <div className="text-muted">Con stock crítico</div>
          </div>
        </div>
      </div>

      {criticos.length > 0 && (
        <div className="alert alert-warning">
          <strong>Productos con stock crítico:</strong>
          <ul className="mb-0">
            {criticos.map((p) => (
              <li key={p.id}>
                {p.nombre}: {p.stock} unidades (mínimo {p.stockCritico})
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Mensajes */}
      {mensaje && <div className="alert alert-success">{mensaje}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      {/* Formulario crear / editar */}
      <form onSubmit={handleSubmit} className="bg-white p-4 border rounded mb-4">
        <h4 className="mb-3">
          {editandoId ? `Editar producto #${editandoId}` : 'Nuevo producto'}
        </h4>

        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label" htmlFor="adm-nombre">Nombre *</label>
            <input id="adm-nombre" name="nombre" className="form-control"
              value={form.nombre} onChange={handleChange} required />
          </div>

          <div className="col-md-6">
            <label className="form-label" htmlFor="adm-categoria">Categoría *</label>
            <select id="adm-categoria" name="categoriaId" className="form-select"
              value={form.categoriaId} onChange={handleChange} required>
              <option value="">-- Selecciona --</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.nombre}</option>
              ))}
            </select>
          </div>

          <div className="col-12">
            <label className="form-label" htmlFor="adm-descripcion">Descripción</label>
            <textarea id="adm-descripcion" name="descripcion" className="form-control" rows="2"
              value={form.descripcion} onChange={handleChange} />
          </div>

          <div className="col-md-3">
            <label className="form-label" htmlFor="adm-precio">Precio (CLP) *</label>
            <input id="adm-precio" name="precio" type="number" min="0" className="form-control"
              value={form.precio} onChange={handleChange} required />
          </div>

          <div className="col-md-3">
            <label className="form-label" htmlFor="adm-stock">Stock *</label>
            <input id="adm-stock" name="stock" type="number" min="0" className="form-control"
              value={form.stock} onChange={handleChange} required />
          </div>

          <div className="col-md-3">
            <label className="form-label" htmlFor="adm-critico">Stock crítico</label>
            <input id="adm-critico" name="stockCritico" type="number" min="0" className="form-control"
              value={form.stockCritico} onChange={handleChange} />
          </div>

          <div className="col-md-3">
            <label className="form-label" htmlFor="adm-imagen">Imagen</label>
            <select id="adm-imagen" name="imagenUrl" className="form-select"
              value={form.imagenUrl} onChange={handleChange}>
              {IMAGENES.map((img) => (
                <option key={img} value={img}>{img.split('/').pop()}</option>
              ))}
            </select>
          </div>

          <div className="col-md-3 d-flex align-items-end">
            <div className="form-check">
              <input id="adm-oferta" name="enOferta" type="checkbox" className="form-check-input"
                checked={form.enOferta} onChange={handleChange} />
              <label className="form-check-label" htmlFor="adm-oferta">En oferta</label>
            </div>
          </div>

          {form.enOferta && (
            <div className="col-md-3">
              <label className="form-label" htmlFor="adm-descuento">Descuento (%)</label>
              <input id="adm-descuento" name="descuento" type="number" min="0" max="100"
                className="form-control" value={form.descuento} onChange={handleChange} />
            </div>
          )}
        </div>

        <div className="d-flex gap-2 mt-4">
          <button type="submit" className="btn btn-success" disabled={guardando}>
            {guardando ? 'Guardando...' : editandoId ? 'Guardar cambios' : 'Crear producto'}
          </button>
          {editandoId && (
            <button type="button" className="btn btn-outline-secondary" onClick={limpiarFormulario}>
              Cancelar edición
            </button>
          )}
        </div>
      </form>

      {/* Tabla de productos */}
      <div className="bg-white p-3 border rounded">
        <h4 className="mb-3">Productos ({products.length})</h4>
        <div className="table-responsive">
          <table className="table align-middle">
            <thead>
              <tr>
                <th>ID</th>
                <th>Imagen</th>
                <th>Nombre</th>
                <th>Categoría</th>
                <th>Precio</th>
                <th>Oferta</th>
                <th>Stock</th>
                <th className="text-end">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => {
                const esCritico = Number(p.stock) <= Number(p.stockCritico);
                return (
                  <tr key={p.id}>
                    <td>{p.id}</td>
                    <td>
                      <img src={p.imagen} alt={p.nombre}
                        style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 4 }} />
                    </td>
                    <td>{p.nombre}</td>
                    <td>{p.categoria}</td>
                    <td>
                      {p.enOferta ? (
                        <>
                          <s className="text-muted small me-1">{formatPrice(p.precio)}</s>
                          {formatPrice(p.precioOferta)}
                        </>
                      ) : (
                        formatPrice(p.precio)
                      )}
                    </td>
                    <td>{p.enOferta ? <span className="badge bg-danger">-{p.descuento}%</span> : '—'}</td>
                    <td>
                      <span className={`badge ${esCritico ? 'bg-warning text-dark' : 'bg-success'}`}>
                        {p.stock}
                      </span>
                    </td>
                    <td className="text-end">
                      <button type="button" className="btn btn-sm btn-outline-primary me-2"
                        onClick={() => handleEditar(p)}>
                        Editar
                      </button>
                      <button type="button" className="btn btn-sm btn-outline-danger"
                        onClick={() => handleEliminar(p)}>
                        Eliminar
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
       <AdminPedidos />
      <AdminUsuarios />
    </main>
  );
}