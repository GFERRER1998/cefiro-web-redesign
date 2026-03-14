import { useState } from 'react';
import { Mail, Phone, MapPin, CheckCircle } from 'lucide-react';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="section" style={{ paddingTop: 'calc(var(--nav-height) + 2rem)' }}>
      <div className="container" style={{ marginBottom: '4rem' }}>
        <h1 className="text-gradient" style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>Asesoramiento Técnico</h1>
        <p className="text-muted" style={{ fontSize: '1.2rem', maxWidth: '750px' }}>
          Deje de adivinar con ventiladores estándar. Nuestro equipo de ingenieros analizará su espacio 
          y le enviará un cálculo termodinámico exacto en menos de 24 horas hábiles.
        </p>
      </div>

      <div className="container">
        <div className="grid-2" style={{ gap: '4rem', alignItems: 'start' }}>
          
          {/* Form */}
          <div className="glass-panel" style={{ padding: '3rem' }}>
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                <CheckCircle size={64} className="text-accent" style={{ margin: '0 auto 1.5rem' }} />
                <h3 className="text-gradient" style={{ fontSize: '2rem', marginBottom: '1rem' }}>Solicitud Recibida</h3>
                <p className="text-muted" style={{ fontSize: '1.1rem' }}>
                  Un especialista de Céfiro está analizando los datos métricos de su instalación. 
                  Nos pondremos en contacto a la brevedad con la recomendación de equipos.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="calc-form">
                <h3 style={{ fontSize: '1.5rem', color: 'white', marginBottom: '2rem' }}>Datos de la Instalación</h3>
                
                <div className="grid-2" style={{ gap: '1.5rem', marginBottom: '1.5rem' }}>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label>Nombre del Solicitante</label>
                    <input type="text" className="form-input" required placeholder="Ing. Juan Pérez" />
                  </div>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label>Empresa</label>
                    <input type="text" className="form-input" required placeholder="Metalúrgica S.A." />
                  </div>
                </div>

                <div className="grid-2" style={{ gap: '1.5rem', marginBottom: '1.5rem' }}>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label>Email Corporativo</label>
                    <input type="email" className="form-input" required placeholder="juan@empresa.com" />
                  </div>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label>Teléfono / WhatsApp</label>
                    <input type="tel" className="form-input" required placeholder="+54 9 11 1234-5678" />
                  </div>
                </div>

                <h3 style={{ fontSize: '1.5rem', color: 'white', margin: '3rem 0 2rem' }}>Cálculo de Ventilación</h3>
                
                <div className="grid-2" style={{ gap: '1.5rem', marginBottom: '1.5rem' }}>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label>Tipo de Espacio</label>
                    <select className="form-input">
                      <option>Depósito de Gran Escala</option>
                      <option>Línea de Producción</option>
                      <option>Gimnasio / Instalación Deportiva</option>
                      <option>Tambos / Agricultura</option>
                      <option>Aeropuerto / Terminal</option>
                    </select>
                  </div>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label>Ciudad de Instalación</label>
                    <input type="text" className="form-input" required placeholder="Ej: Rosario, Santa Fe" />
                  </div>
                </div>

                <div className="grid-3" style={{ gap: '1.5rem', marginBottom: '1.5rem' }}>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label>Superficie (m²)</label>
                    <input type="number" className="form-input" required placeholder="2000" min="50" />
                  </div>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label>Altura Techo (m)</label>
                    <input type="number" className="form-input" required placeholder="8" min="3" />
                  </div>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label>Temp. Verano (°C)</label>
                    <input type="number" className="form-input" required placeholder="32" />
                  </div>
                </div>

                <div className="form-group" style={{ marginTop: '2rem' }}>
                  <label>Comentarios Adicionales o Disposición de Maquinaria</label>
                  <textarea className="form-input" rows="4" placeholder="Tenemos estanterías selectivas de 6m de altura, puentes grúa ocupando parte del espacio, etc..."></textarea>
                </div>

                <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: '2rem' }}>
                  Solicitar Cálculo Gratuito
                </button>
              </form>
            )}
          </div>

          {/* Contact Info Sidebar */}
          <div style={{ padding: '1rem' }}>
            <h3 style={{ fontSize: '1.8rem', color: 'white', marginBottom: '2rem' }}>Oficinas Comerciales</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                <div className="icon-box" style={{ background: 'rgba(0,102,255,0.1)', padding: '1rem', borderRadius: '12px' }}>
                  <MapPin size={24} className="text-primary" />
                </div>
                <div>
                  <strong style={{ display: 'block', color: 'white', fontSize: '1.1rem', marginBottom: '0.3rem' }}>Sede Central & Fábrica</strong>
                  <span className="text-muted">Parque Industrial, Buenos Aires<br/>Argentina</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                <div className="icon-box" style={{ background: 'rgba(0,210,255,0.1)', padding: '1rem', borderRadius: '12px' }}>
                  <Phone size={24} className="text-accent" />
                </div>
                <div>
                  <strong style={{ display: 'block', color: 'white', fontSize: '1.1rem', marginBottom: '0.3rem' }}>Línea Directa Comercial</strong>
                  <span className="text-muted">Lunes a Viernes (09:00 - 18:00)<br/>+54 11 0000 0000</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                <div className="icon-box" style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
                  <Mail size={24} color="white" />
                </div>
                <div>
                  <strong style={{ display: 'block', color: 'white', fontSize: '1.1rem', marginBottom: '0.3rem' }}>Cotizaciones</strong>
                  <span className="text-muted">info@cefiro.com.ar<br/>Respuesta en &lt; 24hs.</span>
                </div>
              </div>
            </div>

            <div className="glass-panel" style={{ marginTop: '3rem', padding: '2rem', background: 'rgba(0,102,255,0.05)' }}>
              <h4 style={{ color: 'white', marginBottom: '0.5rem' }}>¿Necesitas una visita a planta?</h4>
              <p className="text-muted" style={{ fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                Realizamos relevamientos termográficos en sitio para dimensionar proyectos superiores a 5000 m².
              </p>
              <button className="btn btn-outline" style={{ width: '100%', fontSize: '0.9rem' }}>Agendar Visita Técnica</button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
