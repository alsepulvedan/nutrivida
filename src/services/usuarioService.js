import { api } from './api';
import { adaptarUsuario } from './authService';

export const usuarioService = {
  // ADMIN: listado de usuarios (el backend nunca envía contraseñas)
  async listar() {
    const usuarios = await api.get('/api/usuarios');
    return usuarios.map(adaptarUsuario);
  }
};