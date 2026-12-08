import React from 'react';
import { Navigate, Link, useLocation } from 'react-router-dom';
import { useData } from '../context/DataContext';

/**
 * Protege una ruta del frontend.
 * - Sin sesión: redirige al login.
 * - Con sesión pero sin el rol requerido: muestra "Acceso denegado".
 * La seguridad real la aplica el backend (401/403); esto controla la interfaz.
 */
export default function ProtectedRoute({ children, roles }) {
  const { currentUser, isLoading } = useData();
  const location = useLocation();

  // Mientras se restaura la sesión (al recargar), no decidir todavía
  if (isLoading) {
    return (
      <main>
        <p className="text-center my-5">Verificando sesión...</p>
      </main>
    );
  }

  if (!currentUser) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (roles && !roles.includes(currentUser.rol)) {
    return (
      <main>
        <section className="form-container text-center">
          <h2>Acceso denegado</h2>
          <div className="alert alert-danger">
            Tu cuenta ({currentUser.rol}) no tiene permisos para ver esta sección.
          </div>
          <Link to="/" className="btn">
            Volver al inicio
          </Link>
        </section>
      </main>
    );
  }

  return children;
}