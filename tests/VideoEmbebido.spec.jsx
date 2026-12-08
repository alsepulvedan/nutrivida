import React from 'react';
import VideoEmbebido from '../src/components/VideoEmbebido';
import { render } from './helpers';

describe('VideoEmbebido', () => {
  let vista;
  afterEach(() => vista && vista.desmontar());

  it('renderiza un iframe de YouTube con el id y el título recibidos', () => {
    vista = render(<VideoEmbebido videoId="abc123" titulo="Plato saludable" />);
    const iframe = vista.contenedor.querySelector('iframe');
    expect(iframe.src).toContain('/embed/abc123');
    expect(iframe.title).toBe('Plato saludable');
    expect(vista.contenedor.querySelector('figcaption').textContent).toBe('Plato saludable');
  });

  it('no renderiza nada si no recibe videoId', () => {
    vista = render(<VideoEmbebido titulo="x" />);
    expect(vista.contenedor.innerHTML).toBe('');
  });
});
