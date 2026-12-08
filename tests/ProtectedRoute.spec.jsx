import React from 'react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { DataContext } from '../src/context/DataContext';
import ProtectedRoute from '../src/components/ProtectedRoute';
import { render } from './helpers';
import { valorDataContext } from './mockData';

function montar(data) {
  return render(
    <MemoryRouter initialEntries={['/admin']}>
      <DataContext.Provider value={valorDataContext(data)}>
        <Routes>
          <Route path="/login" element={<p>Pantalla login</p>} />
          <Route path="/admin" element={<ProtectedRoute roles={['admin']}><p>Panel secreto</p></ProtectedRoute>} />
        </Routes>
      </DataContext.Provider>
    </MemoryRouter>
  );
}

describe('ProtectedRoute (renderizado condicional por rol)', () => {
  let vista;
  afterEach(() => vista.desmontar());

  it('muestra "Verificando sesión" mientras carga', () => {
    vista = montar({ isLoading: true });
    expect(vista.contenedor.textContent).toContain('Verificando sesión');
  });

  it('redirige al login si no hay sesión', () => {
    vista = montar({ currentUser: null });
    expect(vista.contenedor.textContent).toBe('Pantalla login');
  });

  it('niega el acceso a un rol sin permisos', () => {
    vista = montar({ currentUser: { rol: 'cliente' } });
    expect(vista.contenedor.textContent).toContain('Acceso denegado');
    expect(vista.contenedor.textContent).not.toContain('Panel secreto');
  });

  it('muestra el contenido al rol permitido', () => {
    vista = montar({ currentUser: { rol: 'admin' } });
    expect(vista.contenedor.textContent).toBe('Panel secreto');
  });
});
