import React from 'react';
import Registro from '../src/pages/Registro';
import { render, escribir, enviar, esperar } from './helpers';
import { conProveedores, valorDataContext } from './mockData';

describe('Página Registro', () => {
  let vista, data;
  const $ = (sel) => vista.contenedor.querySelector(sel);

  beforeEach(() => {
    spyOn(window, 'alert');
    data = valorDataContext();
    vista = render(conProveedores(<Registro />, { data }));
  });
  afterEach(() => vista.desmontar());

  it('la comuna está deshabilitada hasta elegir una región', () => {
    expect($('#comuna').disabled).toBeTrue();
    escribir($('#region'), 'nuble');
    expect($('#comuna').disabled).toBeFalse();
  });

  it('sugiere solo las comunas de la región seleccionada', () => {
    escribir($('#region'), 'nuble');
    const opciones = [...$('#comuna').options].map((o) => o.value).filter(Boolean);
    expect(opciones).toEqual(['chillan', 'san-carlos']);
  });

  it('reinicia la comuna al cambiar de región', () => {
    escribir($('#region'), 'rm');
    escribir($('#comuna'), 'santiago');
    escribir($('#region'), 'nuble');
    expect($('#comuna').value).toBe('');
  });

  it('muestra un error y no llama a register si los datos son inválidos', () => {
    escribir($('#nombre'), 'Ana');
    escribir($('#correo'), 'ana@hotmail.com');
    enviar($('#form-registro'));
    expect($('.alert-danger').textContent).toContain('@duoc.cl');
    expect(data.register).not.toHaveBeenCalled();
  });

  it('con datos válidos llama a register con el usuario', async () => {
    escribir($('#nombre'), 'Ana');
    escribir($('#apellidos'), 'Pérez');
    escribir($('#correo'), 'ana@gmail.com');
    escribir($('#correo-confirm'), 'ana@gmail.com');
    escribir($('#password'), 'secreto1');
    escribir($('#password-confirm'), 'secreto1');
    escribir($('#region'), 'rm');
    escribir($('#comuna'), 'providencia');
    enviar($('#form-registro'));
    await esperar();
    expect(data.register).toHaveBeenCalledWith(jasmine.objectContaining({
      nombre: 'Ana', correo: 'ana@gmail.com', region: 'rm', comuna: 'providencia'
    }));
    expect(window.alert).toHaveBeenCalled();
  });

  it('muestra el mensaje del backend si el registro falla', async () => {
    data.register.and.resolveTo({ success: false, message: 'El correo ya existe' });
    escribir($('#nombre'), 'Ana');
    escribir($('#correo'), 'ana@gmail.com');
    escribir($('#correo-confirm'), 'ana@gmail.com');
    escribir($('#password'), 'secreto1');
    escribir($('#password-confirm'), 'secreto1');
    escribir($('#region'), 'rm');
    escribir($('#comuna'), 'santiago');
    enviar($('#form-registro'));
    await esperar();
    expect($('.alert-danger').textContent).toBe('El correo ya existe');
  });
});
