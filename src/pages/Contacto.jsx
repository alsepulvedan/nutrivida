import React, { useState } from 'react';
import CampoCorreo from '../components/CampoCorreo';
import { validarContacto, DOMINIOS_PERMITIDOS } from '../utils/validaciones';

export default function Contacto() {
  const [formData, setFormData] = useState({
    nombre: '',
    correo: '',
    contenido: ''
  });
  const [mensajeExito, setMensajeExito] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const error = validarContacto(formData);
    if (error) {
      alert(error);
      return;
    }

    // Éxito
    alert('¡Mensaje enviado con éxito!');
    setMensajeExito(true);
    setFormData({ nombre: '', correo: '', contenido: '' });
    setTimeout(() => setMensajeExito(false), 4000);
  };

  return (
    <main>
      <section className="form-container">
        <h2>FORMULARIO DE CONTACTOS</h2>

        {mensajeExito && (
          <div
            style={{
              padding: '10px',
              marginBottom: '15px',
              backgroundColor: '#d4edda',
              color: '#155724',
              border: '1px solid #c3e6cb',
              borderRadius: '4px',
              textAlign: 'center'
            }}
          >
            ¡Mensaje enviado con éxito! Te responderemos a la brevedad.
          </div>
        )}

        <form id="form-contacto" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="contacto-nombre">NOMBRE COMPLETO</label>
            <input
              type="text"
              id="contacto-nombre"
              autoComplete="name"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              maxLength={100}
              required
            />
          </div>

          <div>
            <CampoCorreo
              id="contacto-correo"
              name="correo"
              label="CORREO"
              placeholder="ejemplo@duoc.cl"
              value={formData.correo}
              onChange={handleChange}
              maxLength={100}
            />
            <small style={{ color: '#666', fontSize: '0.8rem' }}>
              Dominios permitidos: {DOMINIOS_PERMITIDOS.join(', ')}
            </small>
          </div>

          <div className="form-group">
            <label htmlFor="contacto-contenido">CONTENIDO</label>
            <textarea
              id="contacto-contenido"
              autoComplete="off"
              name="contenido"
              rows={4}
              cols={50}
              value={formData.contenido}
              onChange={handleChange}
              maxLength={500}
              required
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn">
              ENVIAR MENSAJE
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
