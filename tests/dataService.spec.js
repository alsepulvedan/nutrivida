import { dataService } from '../src/services/dataService';

// CRUD del "archivo de datos en JavaScript" con persistencia en localStorage
describe('dataService (CRUD simulado)', () => {
  beforeEach(() => {
    ['nutrivida_products', 'nutrivida_categories', 'nutrivida_users', 'nutrivida_orders'].forEach((k) =>
      localStorage.removeItem(k)
    );
    dataService.init();
  });

  describe('productos', () => {
    it('crea un producto con id nuevo y calcula el precio de oferta', () => {
      const antes = dataService.getProducts().length;
      const p = dataService.createProduct({ nombre: 'Test', precio: '10000', enOferta: true, descuento: '10', stock: '3' });
      expect(dataService.getProducts().length).toBe(antes + 1);
      expect(p.precioOferta).toBe(9000);
      expect(p.stock).toBe(3);
      expect(dataService.getProductById(p.id).nombre).toBe('Test');
    });

    it('actualiza un producto existente y devuelve null si no existe', () => {
      const p = dataService.createProduct({ nombre: 'Test', precio: 1000 });
      const act = dataService.updateProduct(p.id, { precio: 2000, enOferta: true, descuento: 50 });
      expect(act.precioOferta).toBe(1000);
      expect(dataService.updateProduct(99999, { nombre: 'x' })).toBeNull();
    });

    it('elimina un producto', () => {
      const p = dataService.createProduct({ nombre: 'Borrar', precio: 1 });
      dataService.deleteProduct(p.id);
      expect(dataService.getProductById(p.id)).toBeNull();
    });

    it('detecta productos con stock crítico y en oferta', () => {
      const p = dataService.createProduct({ nombre: 'Crítico', precio: 1, stock: 1, stockCritico: 5, enOferta: true, descuento: 5 });
      expect(dataService.getCriticalProducts().some((x) => x.id === p.id)).toBeTrue();
      expect(dataService.getOfferProducts().some((x) => x.id === p.id)).toBeTrue();
    });
  });

  describe('categorías', () => {
    it('crea (con id a partir del nombre), actualiza y elimina', () => {
      const c = dataService.createCategory({ nombre: 'Nueva Cat' });
      expect(c.id).toBe('nueva-cat');
      expect(dataService.updateCategory('nueva-cat', { nombre: 'Editada' }).nombre).toBe('Editada');
      expect(dataService.updateCategory('no-existe', {})).toBeNull();
      dataService.deleteCategory('nueva-cat');
      expect(dataService.getCategoryById('nueva-cat')).toBeNull();
    });
  });

  describe('usuarios', () => {
    it('crea con rol cliente por defecto, busca por correo, actualiza y elimina', () => {
      const u = dataService.createUser({ nombre: 'Ana', correo: 'Ana@Duoc.cl' });
      expect(u.rol).toBe('cliente');
      expect(dataService.getUserByEmail('ana@duoc.cl').id).toBe(u.id);
      expect(dataService.updateUser(u.id, { nombre: 'Ana María' }).nombre).toBe('Ana María');
      expect(dataService.updateUser(99999, {})).toBeNull();
      dataService.deleteUser(u.id);
      expect(dataService.getUserById(u.id)).toBeNull();
    });
  });
});
