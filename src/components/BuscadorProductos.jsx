import React, { useState } from 'react';
import { filtrarProductos } from '../utils/validaciones';

/**
 * Buscador con sugerencias en vivo. Llama a onBuscar(termino) al escribir
 * y muestra hasta 5 productos sugeridos que se pueden elegir con clic.
 */
export default function BuscadorProductos({ productos, onBuscar }) {
  const [termino, setTermino] = useState('');
  const [abierto, setAbierto] = useState(false);

  const sugerencias = termino.trim() ? filtrarProductos(productos, termino).slice(0, 5) : [];

  const cambiar = (valor) => {
    setTermino(valor);
    setAbierto(true);
    onBuscar(valor);
  };

  const elegir = (nombre) => {
    setTermino(nombre);
    setAbierto(false);
    onBuscar(nombre);
  };

  return (
    <div className="position-relative mb-4" style={{ maxWidth: 480, margin: '0 auto' }}>
      <label htmlFor="buscador-productos" className="visually-hidden">Buscar productos</label>
      <input
        id="buscador-productos"
        type="search"
        className="form-control"
        placeholder="Buscar por nombre o categoría..."
        autoComplete="off"
        value={termino}
        onChange={(e) => cambiar(e.target.value)}
        onBlur={() => setTimeout(() => setAbierto(false), 150)}
        role="combobox"
        aria-expanded={abierto && sugerencias.length > 0}
        aria-controls="sugerencias-productos"
      />
      {abierto && sugerencias.length > 0 && (
        <ul id="sugerencias-productos" className="list-group position-absolute w-100 shadow-sm" style={{ zIndex: 10 }} role="listbox">
          {sugerencias.map((p) => (
            <li key={p.id} role="option" aria-selected="false">
              <button
                type="button"
                className="list-group-item list-group-item-action"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => elegir(p.nombre)}
              >
                {p.nombre} <small className="text-muted">· {p.categoria}</small>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
