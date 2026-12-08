import {
  esCorreoValido, tieneDominioPermitido, sugerirCorreos,
  validarContacto, validarRegistro, filtrarProductos, normalizar
} from '../src/utils/validaciones';
import { comunasDeRegion, REGIONES } from '../src/data/regiones';
import { formatPrice } from '../src/services/dataService';

describe('Utilidades de validación', () => {
  describe('correos', () => {
    it('acepta un correo con formato válido y rechaza uno inválido', () => {
      expect(esCorreoValido('ana@duoc.cl')).toBeTrue();
      expect(esCorreoValido('ana@')).toBeFalse();
      expect(esCorreoValido('')).toBeFalse();
    });

    it('solo permite los dominios @duoc.cl, @profesor.duoc.cl y @gmail.com', () => {
      expect(tieneDominioPermitido('ana@duoc.cl')).toBeTrue();
      expect(tieneDominioPermitido('PROFE@PROFESOR.DUOC.CL')).toBeTrue();
      expect(tieneDominioPermitido('ana@gmail.com')).toBeTrue();
      expect(tieneDominioPermitido('ana@hotmail.com')).toBeFalse();
    });
  });

  describe('sugerirCorreos (autocompletado)', () => {
    it('propone los tres dominios cuando solo se escribe el usuario', () => {
      expect(sugerirCorreos('juan')).toEqual(['juan@duoc.cl', 'juan@profesor.duoc.cl', 'juan@gmail.com']);
    });
    it('filtra según el dominio parcial escrito', () => {
      expect(sugerirCorreos('juan@g')).toEqual(['juan@gmail.com']);
      expect(sugerirCorreos('juan@p')).toEqual(['juan@profesor.duoc.cl']);
    });
    it('no sugiere nada con texto vacío o sin usuario', () => {
      expect(sugerirCorreos('')).toEqual([]);
      expect(sugerirCorreos('@gmail')).toEqual([]);
    });
    it('no repite el correo si ya está completo', () => {
      expect(sugerirCorreos('juan@gmail.com')).toEqual([]);
    });
  });

  describe('validarContacto', () => {
    const ok = { nombre: 'Ana', correo: 'ana@duoc.cl', contenido: 'Hola' };
    it('devuelve vacío si todo es correcto', () => expect(validarContacto(ok)).toBe(''));
    it('exige nombre', () => expect(validarContacto({ ...ok, nombre: ' ' })).toContain('nombre'));
    it('limita el nombre a 100 caracteres', () =>
      expect(validarContacto({ ...ok, nombre: 'a'.repeat(101) })).toContain('100'));
    it('exige correo', () => expect(validarContacto({ ...ok, correo: '' })).toContain('correo'));
    it('limita el correo a 100 caracteres', () =>
      expect(validarContacto({ ...ok, correo: 'a'.repeat(95) + '@duoc.cl' })).toContain('100'));
    it('rechaza dominios no permitidos', () =>
      expect(validarContacto({ ...ok, correo: 'ana@yahoo.com' })).toContain('dominios'));
    it('exige mensaje', () => expect(validarContacto({ ...ok, contenido: '' })).toContain('mensaje'));
    it('limita el mensaje a 500 caracteres', () =>
      expect(validarContacto({ ...ok, contenido: 'x'.repeat(501) })).toContain('500'));
  });

  describe('validarRegistro', () => {
    const ok = {
      nombre: 'Ana', correo: 'ana@gmail.com', correoConfirm: 'ana@gmail.com',
      password: 'secreto1', passwordConfirm: 'secreto1', region: 'rm', comuna: 'santiago'
    };
    it('acepta un formulario completo', () => expect(validarRegistro(ok)).toBe(''));
    it('exige nombre', () => expect(validarRegistro({ ...ok, nombre: '' })).toContain('nombre'));
    it('rechaza un correo mal formado', () =>
      expect(validarRegistro({ ...ok, correo: 'ana', correoConfirm: 'ana' })).toContain('válido'));
    it('rechaza un dominio no permitido', () =>
      expect(validarRegistro({ ...ok, correo: 'a@x.com', correoConfirm: 'a@x.com' })).toContain('@duoc.cl'));
    it('detecta correos distintos', () =>
      expect(validarRegistro({ ...ok, correoConfirm: 'otra@gmail.com' })).toContain('no coinciden'));
    it('exige contraseña de 6 o más caracteres', () =>
      expect(validarRegistro({ ...ok, password: '123', passwordConfirm: '123' })).toContain('6'));
    it('detecta contraseñas distintas', () =>
      expect(validarRegistro({ ...ok, passwordConfirm: 'otra123' })).toContain('contraseñas'));
    it('exige región y comuna', () => {
      expect(validarRegistro({ ...ok, region: '' })).toContain('región');
      expect(validarRegistro({ ...ok, comuna: '' })).toContain('comuna');
    });
  });

  describe('filtrarProductos', () => {
    const productos = [
      { id: 1, nombre: 'Proteína Whey', categoria: 'Suplementos' },
      { id: 2, nombre: 'Barra de Avena', categoria: 'Snacks' }
    ];
    it('devuelve todo si no hay término', () => expect(filtrarProductos(productos, '')).toEqual(productos));
    it('busca sin importar mayúsculas ni tildes', () => {
      expect(filtrarProductos(productos, 'PROTEINA').map((p) => p.id)).toEqual([1]);
      expect(normalizar('Ñandú')).toBe('nandu');
    });
    it('busca también por categoría', () => expect(filtrarProductos(productos, 'snack').length).toBe(1));
    it('devuelve lista vacía si no hay coincidencias', () => expect(filtrarProductos(productos, 'zzz')).toEqual([]));
  });

  describe('datos de apoyo', () => {
    it('comunasDeRegion entrega solo las comunas de la región pedida', () => {
      expect(comunasDeRegion('nuble').map((c) => c.id)).toEqual(['chillan', 'san-carlos']);
      expect(comunasDeRegion('inexistente')).toEqual([]);
      expect(REGIONES.length).toBeGreaterThan(0);
    });
    it('formatPrice formatea en pesos chilenos', () => {
      expect(formatPrice(25990)).toBe('$25.990');
      expect(formatPrice(undefined)).toBe('$0');
    });
  });
});
