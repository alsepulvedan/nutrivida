import React, { useState } from 'react';
import CampoCorreo from '../src/components/CampoCorreo';
import { render, escribir } from './helpers';

function Envoltorio() {
  const [v, setV] = useState('');
  return <CampoCorreo id="c" name="correo" label="CORREO" value={v} onChange={(e) => setV(e.target.value)} />;
}

describe('CampoCorreo', () => {
  let vista;
  afterEach(() => vista && vista.desmontar());

  it('tiene autocompletado del navegador y una lista de sugerencias asociada', () => {
    vista = render(<Envoltorio />);
    const input = vista.contenedor.querySelector('input');
    expect(input.getAttribute('autocomplete')).toBe('email');
    const datalist = vista.contenedor.querySelector('datalist');
    expect(input.getAttribute('list')).toBe(datalist.id);
    expect(datalist.children.length).toBe(0);
  });

  it('actualiza las sugerencias de dominio mientras se escribe', () => {
    vista = render(<Envoltorio />);
    const input = vista.contenedor.querySelector('input');
    escribir(input, 'ana');
    let opciones = [...vista.contenedor.querySelectorAll('datalist option')].map((o) => o.value);
    expect(opciones).toEqual(['ana@duoc.cl', 'ana@profesor.duoc.cl', 'ana@gmail.com']);

    escribir(input, 'ana@gm');
    opciones = [...vista.contenedor.querySelectorAll('datalist option')].map((o) => o.value);
    expect(opciones).toEqual(['ana@gmail.com']);
  });
});
