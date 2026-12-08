import React, { useId } from 'react';
import { sugerirCorreos } from '../utils/validaciones';

/**
 * Input de correo con autocompletado del navegador (autoComplete="email")
 * y sugerencias de dominios permitidos mediante <datalist>.
 */
export default function CampoCorreo({ id, name, value, onChange, label, placeholder, autoComplete = 'email', maxLength }) {
  const listaId = `${useId()}-sugerencias`;
  const sugerencias = sugerirCorreos(value);

  return (
    <div className="form-group">
      <label htmlFor={id}>{label}</label>
      <input
        type="email"
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        maxLength={maxLength}
        list={listaId}
        required
      />
      <datalist id={listaId}>
        {sugerencias.map((s) => (
          <option key={s} value={s} />
        ))}
      </datalist>
    </div>
  );
}
