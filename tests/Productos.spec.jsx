import React from 'react';
import Productos from '../src/pages/Productos';
import { render, escribir } from './helpers';
import { conProveedores } from './mockData';

describe('Página Productos', () => {
  let vista;
  beforeEach(() => (vista = render(conProveedores(<Productos />))));
  afterEach(() => vista.desmontar());

  const tarjetas = () => vista.contenedor.querySelectorAll('.producto-card');

  it('lista todos los productos del contexto', () => {
    expect(tarjetas().length).toBe(3);
  });

  it('filtra el catálogo al buscar', () => {
    escribir(vista.contenedor.querySelector('#buscador-productos'), 'avena');
    expect(tarjetas().length).toBe(1);
    expect(tarjetas()[0].textContent).toContain('Barra de Avena');
  });

  it('muestra un mensaje cuando no hay resultados', () => {
    escribir(vista.contenedor.querySelector('#buscador-productos'), 'pizza');
    expect(tarjetas().length).toBe(0);
    expect(vista.contenedor.textContent).toContain('No encontramos productos');
  });
});
