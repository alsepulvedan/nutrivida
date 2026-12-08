import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import CampoCorreo from '../components/CampoCorreo';
import { validarRegistro } from '../utils/validaciones';
import { REGIONES, comunasDeRegion } from '../data/regiones';

export default function Registro() {
  const [formData, setFormData] = useState({
    nombre: '',
    apellidos: '',
    correo: '',
    correoConfirm: '',
    password: '',
    passwordConfirm: '',
    telefono: '',
    calle: '',
    depto: '',
    region: '',
    comuna: ''
  });

  const [errorMsg, setErrorMsg] = useState('');
  const { register } = useData();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) =>
      // Al cambiar la región se reinicia la comuna (las sugerencias dependen de la región)
      name === 'region' ? { ...prev, region: value, comuna: '' } : { ...prev, [name]: value }
    );
  };

  const comunas = comunasDeRegion(formData.region);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    const nombre = formData.nombre.trim();
    const apellidos = formData.apellidos.trim();
    const correo = formData.correo.trim();
    const password = formData.password.trim();
    const region = formData.region;
    const comuna = formData.comuna;

    const error = validarRegistro(formData);
    if (error) {
      setErrorMsg(error);
      return;
    }

    const result = await register({
      nombre,
      apellidos: apellidos || 'Cliente',
      correo,
      password,
      telefono: formData.telefono,
      calle: formData.calle,
      depto: formData.depto,
      region,
      comuna,
      indicaciones: ''
    });

    if (!result.success) {
      setErrorMsg(result.message);
      return;
    }

    alert(`¡Registro exitoso! Bienvenido/a a NutriVida, ${result.user.nombre}.`);
    navigate('/');
  };
  
  return (
    <main>
      <section className="form-container">
        <h2>Registro de usuario</h2>

        {errorMsg && (
          <div className="alert alert-danger" role="alert">
            {errorMsg}
          </div>
        )}

        <form id="form-registro" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="nombre">NOMBRE</label>
              <input
                type="text"
                id="nombre"
                autoComplete="given-name"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="apellidos">APELLIDOS</label>
              <input
                type="text"
                id="apellidos"
                autoComplete="family-name"
                name="apellidos"
                value={formData.apellidos}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <CampoCorreo id="correo" name="correo" label="CORREO" value={formData.correo} onChange={handleChange} placeholder="nombre@duoc.cl" />

          <CampoCorreo id="correo-confirm" name="correoConfirm" label="CONFIRMAR CORREO" value={formData.correoConfirm} onChange={handleChange} autoComplete="off" />

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="password">CONTRASEÑA</label>
              <input
                type="password"
                id="password"
                autoComplete="new-password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password-confirm">CONFIRMAR CONTRASEÑA</label>
              <input
                type="password"
                id="password-confirm"
                autoComplete="new-password"
                name="passwordConfirm"
                value={formData.passwordConfirm}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="telefono">TELÉFONO (opcional)</label>
            <input
              type="tel"
              id="telefono"
              autoComplete="tel"
              name="telefono"
              value={formData.telefono}
              onChange={handleChange}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="calle">CALLE / DIRECCIÓN</label>
              <input
                type="text"
                id="calle"
                autoComplete="address-line1"
                name="calle"
                placeholder="Ej: Los Crisantemos, Edificio Norte"
                value={formData.calle}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="depto">DEPTO / CASA (opcional)</label>
              <input
                type="text"
                id="depto"
                autoComplete="address-line2"
                name="depto"
                placeholder="Ej: Depto 603"
                value={formData.depto}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Selectores de Región y Comuna según la pauta */}
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="region">Región</label>
              <select
                id="region"
                autoComplete="address-level1"
                name="region"
                value={formData.region}
                onChange={handleChange}
                required
              >
                <option value="">-- Seleccione la región --</option>
                {REGIONES.map((r) => (
                  <option key={r.id} value={r.id}>{r.nombre}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="comuna">Comuna</label>
              <select
                id="comuna"
                autoComplete="address-level2"
                name="comuna"
                value={formData.comuna}
                onChange={handleChange}
                disabled={!formData.region}
                required
              >
                <option value="">{formData.region ? '-- Seleccione la comuna --' : '-- Primero elija una región --'}</option>
                {comunas.map((c) => (
                  <option key={c.id} value={c.id}>{c.nombre}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn">
              REGISTRAR
            </button>
          </div>

          <p style={{ marginTop: '15px', textAlign: 'center', fontSize: '0.9rem' }}>
            ¿Ya tienes una cuenta?{' '}
            <Link to="/login" style={{ color: '#4a3f2a', textDecoration: 'underline' }}>
              Inicia sesión aquí
            </Link>
          </p>
        </form>
      </section>
    </main>
  );
}
