import { adaptarProducto } from '../src/services/catalogoService';
import { adaptarUsuario } from '../src/services/authService';
import { colorEstado, formatearFecha, ESTADOS_PEDIDO } from '../src/services/pedidoService';
import { tokenStorage, ApiError } from '../src/services/api';

describe('Servicios (adaptadores y utilidades)', () => {
  it('adaptarProducto convierte el formato del backend al del frontend', () => {
    const p = adaptarProducto({ id: 1, imagenUrl: 'x.jpg', categoria: { id: 3, nombre: 'Snacks' } });
    expect(p.imagen).toBe('x.jpg');
    expect(p.categoria).toBe('Snacks');
    expect(p.categoriaId).toBe(3);
    const sinCat = adaptarProducto({ id: 2 });
    expect(sinCat.categoria).toBe('Sin categoría');
    expect(sinCat.categoriaId).toBeNull();
  });

  it('adaptarUsuario traduce email→correo y el rol a minúsculas', () => {
    expect(adaptarUsuario({ email: 'a@duoc.cl', rol: 'ADMIN' })).toEqual(
      jasmine.objectContaining({ correo: 'a@duoc.cl', rol: 'admin' })
    );
    expect(adaptarUsuario({ email: 'b@duoc.cl' }).rol).toBe('cliente');
    expect(adaptarUsuario(null)).toBeNull();
  });

  it('colorEstado asigna una clase de Bootstrap a cada estado', () => {
    ESTADOS_PEDIDO.forEach((e) => expect(colorEstado(e)).toMatch(/^bg-/));
    expect(colorEstado('OTRO')).toBe('bg-light text-dark');
  });

  it('formatearFecha devuelve vacío sin fecha y texto con fecha', () => {
    expect(formatearFecha(null)).toBe('');
    expect(formatearFecha('2026-01-15T10:00:00Z')).toContain('2026');
  });

  it('tokenStorage guarda, lee y borra la sesión', () => {
    tokenStorage.save({ token: 't', refreshToken: 'r', id: 1, nombre: 'Ana', email: 'a@duoc.cl', rol: 'CLIENTE' });
    expect(tokenStorage.getAccess()).toBe('t');
    expect(tokenStorage.getRefresh()).toBe('r');
    expect(tokenStorage.getUser().nombre).toBe('Ana');
    tokenStorage.clear();
    expect(tokenStorage.getAccess()).toBeNull();
    expect(tokenStorage.getUser()).toBeNull();
  });

  it('ApiError conserva el status y los datos de la respuesta', () => {
    const err = new ApiError('No autorizado', 401, { detalle: 'x' });
    expect(err instanceof Error).toBeTrue();
    expect(err.status).toBe(401);
    expect(err.data.detalle).toBe('x');
  });
});
