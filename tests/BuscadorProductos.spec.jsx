import React from 'react';
import BuscadorProductos from '../src/components/BuscadorProductos';
import { render, escribir, click } from './helpers';
import { PRODUCTOS } from './mockData';

describe('BuscadorProductos', () => {
  let vista, onBuscar;
  beforeEach(() => {
    onBuscar = jasmine.createSpy('onBuscar');
    vista = render(<BuscadorProductos productos={PRODUCTOS} onBuscar={onBuscar} />);
  });
  afterEach(() => vista.desmontar());

  const input = () => vista.contenedor.querySelector('input');
  const sugerencias = () => [...vista.contenedor.querySelectorAll('[role="option"] button')];

  it('no muestra sugerencias al inicio', () => {
    expect(sugerencias().length).toBe(0);
    expect(input().getAttribute('autocomplete')).toBe('off');
  });

  it('muestra sugerencias que coinciden con lo escrito y avisa al padre', () => {
    escribir(input(), 'supl');
    expect(sugerencias().length).toBe(2);
    expect(onBuscar).toHaveBeenCalledWith('supl');
  });

  it('al hacer clic en una sugerencia completa el campo y cierra la lista', () => {
    escribir(input(), 'crea');
    click(sugerencias()[0]);
    expect(input().value).toBe('Creatina Monohidrato');
    expect(onBuscar).toHaveBeenCalledWith('Creatina Monohidrato');
    expect(sugerencias().length).toBe(0);
  });

  it('no muestra sugerencias si no hay coincidencias', () => {
    escribir(input(), 'xyz');
    expect(sugerencias().length).toBe(0);
  });
});
