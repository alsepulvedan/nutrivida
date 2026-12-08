import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { DataContext } from '../src/context/DataContext';

const PIXEL = 'data:image/gif;base64,R0lGODlhAQABAAAAACw=';

export const PRODUCTOS = [
  { id: 1, nombre: 'Proteína Whey', categoria: 'Suplementos', precio: 25990, imagen: PIXEL, enOferta: false },
  { id: 2, nombre: 'Creatina Monohidrato', categoria: 'Suplementos', precio: 19990, precioOferta: 15992, descuento: 20, imagen: PIXEL, enOferta: true },
  { id: 3, nombre: 'Barra de Avena', categoria: 'Snacks Saludables', precio: 1490, imagen: PIXEL, enOferta: false }
];

export function valorDataContext(extra = {}) {
  return {
    products: PRODUCTOS,
    categories: [],
    currentUser: null,
    isLoading: false,
    login: jasmine.createSpy('login').and.resolveTo({ success: true, user: { nombre: 'Ana', rol: 'cliente' } }),
    logout: jasmine.createSpy('logout'),
    register: jasmine.createSpy('register').and.resolveTo({ success: true, user: { nombre: 'Ana' } }),
    ...extra
  };
}

/** Envuelve un componente con Router + DataContext simulado (sin llamar al backend). */
export function conProveedores(ui, { data = valorDataContext(), ruta = '/' } = {}) {
  return (
    <MemoryRouter initialEntries={[ruta]}>
      <DataContext.Provider value={data}>{ui}</DataContext.Provider>
    </MemoryRouter>
  );
}
