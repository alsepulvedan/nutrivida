import React from 'react';
import { CartProvider, useCart } from '../src/context/CartContext';
import { render, click } from './helpers';
import { PRODUCTOS } from './mockData';

function CarritoDePrueba() {
  const { cart, addToCart, updateQuantity, removeFromCart, clearCart, totalItems, totalPrecio } = useCart();
  return (
    <div>
      <span id="items">{totalItems}</span>
      <span id="total">{totalPrecio}</span>
      <span id="lineas">{cart.length}</span>
      <button id="add-normal" onClick={() => addToCart(PRODUCTOS[0])}>+</button>
      <button id="add-oferta" onClick={() => addToCart(PRODUCTOS[1], 2)}>+</button>
      <button id="qty" onClick={() => updateQuantity(1, 5)}>qty</button>
      <button id="qty-mala" onClick={() => updateQuantity(1, 'abc')}>qty</button>
      <button id="quitar" onClick={() => removeFromCart(1)}>-</button>
      <button id="vaciar" onClick={clearCart}>x</button>
    </div>
  );
}

describe('CartContext (estado del carrito)', () => {
  let vista;
  const txt = (id) => vista.contenedor.querySelector(`#${id}`).textContent;
  const btn = (id) => click(vista.contenedor.querySelector(`#${id}`));

  beforeEach(() => {
    localStorage.removeItem('nutrivida_cart');
    vista = render(<CartProvider><CarritoDePrueba /></CartProvider>);
  });
  afterEach(() => vista.desmontar());

  it('comienza vacío', () => {
    expect(txt('items')).toBe('0');
    expect(txt('total')).toBe('0');
  });

  it('agrega productos y acumula cantidad si se repite', () => {
    btn('add-normal');
    btn('add-normal');
    expect(txt('lineas')).toBe('1');
    expect(txt('items')).toBe('2');
    expect(txt('total')).toBe(String(25990 * 2));
  });

  it('usa el precio de oferta cuando el producto está en oferta', () => {
    btn('add-oferta');
    expect(txt('items')).toBe('2');
    expect(txt('total')).toBe(String(15992 * 2));
  });

  it('actualiza la cantidad y no permite valores inválidos (mínimo 1)', () => {
    btn('add-normal');
    btn('qty');
    expect(txt('items')).toBe('5');
    btn('qty-mala');
    expect(txt('items')).toBe('1');
  });

  it('elimina un producto y vacía el carrito', () => {
    btn('add-normal');
    btn('add-oferta');
    btn('quitar');
    expect(txt('lineas')).toBe('1');
    btn('vaciar');
    expect(txt('lineas')).toBe('0');
  });

  it('persiste el carrito en localStorage', () => {
    btn('add-normal');
    const guardado = JSON.parse(localStorage.getItem('nutrivida_cart'));
    expect(guardado.length).toBe(1);
    expect(guardado[0].product.id).toBe(1);
  });

  it('recupera el carrito guardado al montar', () => {
    btn('add-normal');
    vista.desmontar();
    vista = render(<CartProvider><CarritoDePrueba /></CartProvider>);
    expect(txt('items')).toBe('1');
  });

  it('useCart lanza error si se usa fuera del CartProvider', () => {
    function Suelto() { useCart(); return null; }
    spyOn(console, 'error');
    expect(() => render(<Suelto />)).toThrowError(/CartProvider/);
  });
});
