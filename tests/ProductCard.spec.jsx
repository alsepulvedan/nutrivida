import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import ProductCard from '../src/components/ProductCard';
import { render } from './helpers';
import { PRODUCTOS } from './mockData';

describe('ProductCard', () => {
  let vista;
  afterEach(() => vista && vista.desmontar());

  const montar = (props) => render(<MemoryRouter><ProductCard {...props} /></MemoryRouter>);

  it('renderiza nombre, categoría, imagen y precio recibidos por props', () => {
    vista = montar({ product: PRODUCTOS[0] });
    const c = vista.contenedor;
    expect(c.querySelector('h4').textContent).toBe('Proteína Whey');
    expect(c.textContent).toContain('Suplementos');
    expect(c.querySelector('img').getAttribute('alt')).toBe('Proteína Whey');
    expect(c.querySelector('.precio').textContent).toBe('$25.990');
  });

  it('enlaza al detalle del producto', () => {
    vista = montar({ product: PRODUCTOS[0] });
    expect(vista.contenedor.querySelector('a').getAttribute('href')).toBe('/productos/1');
  });

  it('muestra el descuento y el precio de oferta solo si el producto está en oferta', () => {
    vista = montar({ product: PRODUCTOS[1] });
    expect(vista.contenedor.querySelector('.badge').textContent).toBe('-20%');
    expect(vista.contenedor.querySelector('.precio').textContent).toContain('$15.992');
    vista.desmontar();

    vista = montar({ product: PRODUCTOS[0] });
    expect(vista.contenedor.querySelector('.badge')).toBeNull();
  });

  it('oculta el botón "Ver detalle" con showButton=false', () => {
    vista = montar({ product: PRODUCTOS[0], showButton: false });
    expect(vista.contenedor.querySelector('a.btn')).toBeNull();
  });
});
