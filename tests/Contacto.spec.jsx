import React from 'react';
import Contacto from '../src/pages/Contacto';
import { render, escribir, enviar } from './helpers';

describe('Página Contacto (eventos del formulario)', () => {
  let vista;
  const $ = (sel) => vista.contenedor.querySelector(sel);

  beforeEach(() => {
    spyOn(window, 'alert');
    jasmine.clock().install();
    vista = render(<Contacto />);
  });
  afterEach(() => {
    vista.desmontar();
    jasmine.clock().uninstall();
  });

  it('renderiza los campos con autocompletado', () => {
    expect($('#contacto-nombre').getAttribute('autocomplete')).toBe('name');
    expect($('#contacto-correo').getAttribute('autocomplete')).toBe('email');
  });

  it('alerta y no envía si el dominio del correo no está permitido', () => {
    escribir($('#contacto-nombre'), 'Ana');
    escribir($('#contacto-correo'), 'ana@hotmail.com');
    escribir($('#contacto-contenido'), 'Hola');
    enviar($('#form-contacto'));
    expect(window.alert).toHaveBeenCalledWith(jasmine.stringContaining('dominios permitidos'));
    expect(vista.contenedor.textContent).not.toContain('Te responderemos');
  });

  it('con datos válidos muestra el mensaje de éxito y limpia el formulario', () => {
    escribir($('#contacto-nombre'), 'Ana');
    escribir($('#contacto-correo'), 'ana@duoc.cl');
    escribir($('#contacto-contenido'), 'Quiero una consulta');
    enviar($('#form-contacto'));
    expect(window.alert).toHaveBeenCalledWith('¡Mensaje enviado con éxito!');
    expect(vista.contenedor.textContent).toContain('Te responderemos');
    expect($('#contacto-nombre').value).toBe('');
  });
});
