// Reglas de validación compartidas por los formularios (Registro, Contacto, Login).
// Son funciones puras: reciben datos y devuelven un mensaje de error o '' si todo está bien.

export const DOMINIOS_PERMITIDOS = ['@duoc.cl', '@profesor.duoc.cl', '@gmail.com'];

const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function esCorreoValido(correo) {
  return REGEX_EMAIL.test(String(correo || '').trim());
}

export function tieneDominioPermitido(correo) {
  const c = String(correo || '').trim().toLowerCase();
  return DOMINIOS_PERMITIDOS.some((d) => c.endsWith(d));
}

/**
 * Sugerencias de correo: a partir de lo que el usuario escribe
 * propone completar con los dominios permitidos.
 *   'juan'        -> ['juan@duoc.cl', 'juan@profesor.duoc.cl', 'juan@gmail.com']
 *   'juan@g'      -> ['juan@gmail.com']
 */
export function sugerirCorreos(valor) {
  const texto = String(valor || '').trim().toLowerCase();
  if (!texto) return [];
  const [usuario, dominioParcial = ''] = texto.split('@');
  if (!usuario) return [];
  return DOMINIOS_PERMITIDOS
    .filter((d) => d.slice(1).startsWith(dominioParcial))
    .map((d) => `${usuario}${d}`)
    .filter((c) => c !== texto);
}

export function validarContacto({ nombre, correo, contenido }) {
  const n = String(nombre || '').trim();
  const c = String(correo || '').trim().toLowerCase();
  const m = String(contenido || '').trim();

  if (n === '') return 'Por favor, ingresa tu nombre.';
  if (n.length > 100) return 'El nombre no puede superar los 100 caracteres.';
  if (c === '') return 'Por favor, ingresa tu correo.';
  if (c.length > 100) return 'El correo no puede superar los 100 caracteres.';
  if (!tieneDominioPermitido(c)) {
    return 'El correo debe pertenecer a uno de los dominios permitidos: @duoc.cl, @profesor.duoc.cl o @gmail.com';
  }
  if (m === '') return 'Por favor, escribe tu mensaje.';
  if (m.length > 500) return 'El mensaje no puede superar los 500 caracteres.';
  return '';
}

export function validarRegistro(f) {
  const nombre = String(f.nombre || '').trim();
  const correo = String(f.correo || '').trim();
  const password = String(f.password || '').trim();

  if (nombre === '') return 'Por favor, ingresa tu nombre.';
  if (!esCorreoValido(correo)) return 'Por favor, ingresa un correo electrónico válido.';
  if (!tieneDominioPermitido(correo)) {
    return 'El correo debe ser @duoc.cl, @profesor.duoc.cl o @gmail.com.';
  }
  if (correo !== String(f.correoConfirm || '').trim()) return 'Los correos electrónicos no coinciden.';
  if (password.length < 6) return 'La contraseña debe tener al menos 6 caracteres.';
  if (password !== String(f.passwordConfirm || '').trim()) return 'Las contraseñas no coinciden.';
  if (!f.region) return 'Por favor, selecciona una región.';
  if (!f.comuna) return 'Por favor, selecciona una comuna.';
  return '';
}

/** Filtra productos por texto (nombre o categoría), sin distinguir mayúsculas ni tildes. */
export function normalizar(texto) {
  return String(texto || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');
}

export function filtrarProductos(productos, termino) {
  const t = normalizar(termino).trim();
  if (!t) return productos;
  return productos.filter(
    (p) => normalizar(p.nombre).includes(t) || normalizar(p.categoria).includes(t)
  );
}
