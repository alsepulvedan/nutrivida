import React from 'react';
import Login from '../src/pages/Login';
import { render, escribir, enviar, esperar, click } from './helpers';
import { conProveedores, valorDataContext } from './mockData';

describe('Página Login', () => {
  let vista;
  const $ = (sel) => vista.contenedor.querySelector(sel);
  beforeEach(() => spyOn(window, 'alert'));
  afterEach(() => vista.desmontar());

  it('usa autocompletado de usuario y contraseña', () => {
    vista = render(conProveedores(<Login />));
    expect($('#login-correo').getAttribute('autocomplete')).toBe('username');
    expect($('#login-password').getAttribute('autocomplete')).toBe('current-password');
  });

  it('muestra error si se envía vacío', () => {
    vista = render(conProveedores(<Login />));
    enviar($('#form-login'));
    expect($('.alert-danger').textContent).toContain('correo y contraseña');
  });

  it('llama a login con las credenciales escritas', async () => {
    const data = valorDataContext();
    vista = render(conProveedores(<Login />, { data }));
    escribir($('#login-correo'), 'ana@gmail.com');
    escribir($('#login-password'), 'secreto1');
    enviar($('#form-login'));
    await esperar();
    expect(data.login).toHaveBeenCalledWith('ana@gmail.com', 'secreto1');
  });

  it('muestra el error del backend si las credenciales son inválidas', async () => {
    const data = valorDataContext();
    data.login.and.resolveTo({ success: false, message: 'Credenciales incorrectas' });
    vista = render(conProveedores(<Login />, { data }));
    escribir($('#login-correo'), 'ana@gmail.com');
    escribir($('#login-password'), 'mala');
    enviar($('#form-login'));
    await esperar();
    expect($('.alert-danger').textContent).toBe('Credenciales incorrectas');
  });

  it('con sesión activa muestra el usuario y el botón de admin solo si es admin', () => {
    const admin = { nombre: 'Ad', apellidos: 'Min', correo: 'a@duoc.cl', rol: 'admin' };
    vista = render(conProveedores(<Login />, { data: valorDataContext({ currentUser: admin }) }));
    expect(vista.contenedor.textContent).toContain('Sesión Activa');
    expect(vista.contenedor.textContent).toContain('Panel Admin');
    vista.desmontar();

    const data = valorDataContext({ currentUser: { ...admin, rol: 'cliente' } });
    vista = render(conProveedores(<Login />, { data }));
    expect(vista.contenedor.textContent).not.toContain('Panel Admin');
    click($('button.btn-danger'));
    expect(data.logout).toHaveBeenCalled();
  });
});
