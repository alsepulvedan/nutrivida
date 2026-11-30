/**
 * Cliente HTTP central de NutriVida.
 * Todas las llamadas al backend pasan por aquí:
 *  - agrega el token JWT
 *  - renueva el token automáticamente si vence (refresh)
 *  - convierte los errores del backend en mensajes legibles
 */

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

const KEYS = {
  TOKEN: 'nutrivida_token',
  REFRESH: 'nutrivida_refresh',
  USER: 'nutrivida_user'
};

// Rutas donde un 401 NO debe intentar renovar el token
const RUTAS_SIN_REFRESH = ['/api/auth/login', '/api/auth/registro', '/api/auth/refresh'];

// ---------- Error personalizado ----------
export class ApiError extends Error {
  constructor(message, status, data) {
    super(message);
    this.status = status;
    this.data = data;
  }
}

// ---------- Manejo de tokens ----------
export const tokenStorage = {
  getAccess() {
    return localStorage.getItem(KEYS.TOKEN);
  },
  getRefresh() {
    return localStorage.getItem(KEYS.REFRESH);
  },
  getUser() {
    try {
      const raw = localStorage.getItem(KEYS.USER);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },
  save(authResponse) {
    localStorage.setItem(KEYS.TOKEN, authResponse.token);
    localStorage.setItem(KEYS.REFRESH, authResponse.refreshToken);
    localStorage.setItem(
      KEYS.USER,
      JSON.stringify({
        id: authResponse.id,
        nombre: authResponse.nombre,
        email: authResponse.email,
        rol: authResponse.rol
      })
    );
  },
  clear() {
    localStorage.removeItem(KEYS.TOKEN);
    localStorage.removeItem(KEYS.REFRESH);
    localStorage.removeItem(KEYS.USER);
  }
};

// ---------- Renovación del token ----------
let refreshEnCurso = null;

async function refrescarToken() {
  const refreshToken = tokenStorage.getRefresh();
  if (!refreshToken) return false;

  // Si varias peticiones fallan a la vez, todas esperan el mismo refresh
  if (!refreshEnCurso) {
    refreshEnCurso = fetch(`${API_URL}/api/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken })
    })
      .then(async (res) => {
        if (!res.ok) return false;
        tokenStorage.save(await res.json());
        return true;
      })
      .catch(() => false)
      .finally(() => {
        refreshEnCurso = null;
      });
  }
  return refreshEnCurso;
}

// ---------- Función principal ----------
async function apiFetch(path, options = {}, reintentar = true) {
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };

  const token = tokenStorage.getAccess();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let res;
  try {
    res = await fetch(`${API_URL}${path}`, { ...options, headers });
  } catch {
    throw new ApiError('No se pudo conectar con el servidor. ¿Está encendido el backend?', 0);
  }

  // Token vencido: intentar renovarlo una sola vez y repetir la petición
  if (res.status === 401 && reintentar && !RUTAS_SIN_REFRESH.includes(path)) {
    const renovado = await refrescarToken();
    if (renovado) {
      return apiFetch(path, options, false);
    }
    tokenStorage.clear();
    window.dispatchEvent(new Event('sesion-expirada'));
  }

  if (res.status === 204) return null;

  const texto = await res.text();
  let data = null;
  try {
    data = texto ? JSON.parse(texto) : null;
  } catch {
    data = texto;
  }

  if (!res.ok) {
    const mensaje =
      data?.mensaje ||
      (data?.campos ? Object.values(data.campos).join('. ') : null) ||
      `Error ${res.status}`;
    throw new ApiError(mensaje, res.status, data);
  }

  return data;
}

// ---------- Atajos por método HTTP ----------
export const api = {
  get: (path) => apiFetch(path),
  post: (path, body) => apiFetch(path, { method: 'POST', body: JSON.stringify(body) }),
  put: (path, body) => apiFetch(path, { method: 'PUT', body: JSON.stringify(body) }),
  delete: (path) => apiFetch(path, { method: 'DELETE' })
};