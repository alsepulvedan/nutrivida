import { api, tokenStorage } from './api';

/**
 * Traduce el usuario del backend al formato que usan las páginas.
 * Backend:  { email, rol: "ADMIN" }
 * Frontend: { correo, rol: "admin" }
 */
export function adaptarUsuario(u) {
  if (!u) return null;
  return {
    ...u,
    correo: u.email,
    rol: u.rol ? u.rol.toLowerCase() : 'cliente'
  };
}

export const authService = {
  // Login: guarda los tokens y luego trae el perfil completo
  async login(email, password) {
    const respuesta = await api.post('/api/auth/login', { email, password });
    tokenStorage.save(respuesta);
    return this.obtenerPerfil();
  },

  // Registro: el backend crea un CLIENTE y devuelve tokens (queda logueado)
  async registrar(datos) {
    const respuesta = await api.post('/api/auth/registro', {
      nombre: datos.nombre,
      apellidos: datos.apellidos,
      email: datos.correo,
      password: datos.password,
      telefono: datos.telefono,
      calle: datos.calle,
      depto: datos.depto,
      region: datos.region,
      comuna: datos.comuna,
      indicaciones: datos.indicaciones
    });
    tokenStorage.save(respuesta);
    return this.obtenerPerfil();
  },

  // Datos del usuario logueado (usa el token)
  async obtenerPerfil() {
    const perfil = await api.get('/api/auth/me');
    return adaptarUsuario(perfil);
  },

  haySesion() {
    return Boolean(tokenStorage.getAccess());
  },

  logout() {
    tokenStorage.clear();
  }
};