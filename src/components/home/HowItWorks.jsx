import { PlayCircle, Wind, Layers, ArrowDownToLine } from 'lucide-react';
import './Home.css';

const HowItWorks = () => {
  return (
    <section className="section">
      <div className="container">
        <div className="grid-2" style={{ alignItems: 'center' }}>
          
          <div className="how-it-works-content">
            <h2 className="text-gradient">Cómo funciona la magia HVLS</h2>
            <p className="text-muted" style={{ margin: '1.5rem 0 2.5rem', fontSize: '1.1rem' }}>
              HVLS significa "High Volume, Low Speed" (Alto Volumen, Baja Velocidad). 
              A diferencia de la ventilación tradicional que dispara aire focalizado y ruidoso, 
              Céfiro mueve hasta <strong className="text-accent">13.000 m³ de aire por minuto</strong> creando una brisa suave que inunda todo el espacio.
            </p>

            <div className="feature-list" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div className="feature-item" style={{ display: 'flex', gap: '1.5rem' }}>
                <div className="feature-icon" style={{ padding: '1rem', background: 'rgba(0,102,255,0.1)', borderRadius: '12px', height: 'fit-content' }}>
                  <Wind size={32} className="text-primary" />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Flujo Masivo a Baja Velocidad</h4>
                  <p className="text-muted">Desplaza gigantescas columnas de aire hacia el suelo, que al impactar se esparcen en todas direcciones lavando el espacio completo.</p>
                </div>
              </div>

              <div className="feature-item" style={{ display: 'flex', gap: '1.5rem' }}>
                <div className="feature-icon" style={{ padding: '1rem', background: 'rgba(0,210,255,0.1)', borderRadius: '12px', height: 'fit-content' }}>
                  <Layers size={32} className="text-accent" />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Destruye la Estratificación</h4>
                  <p className="text-muted">En invierno, recupera el calor atrapado en el techo bajándolo al nivel del piso (Down-Draft), ahorrando en calefacción.</p>
                </div>
              </div>

              <div className="feature-item" style={{ display: 'flex', gap: '1.5rem' }}>
                <div className="feature-icon" style={{ padding: '1rem', background: 'var(--bg-card)', borderRadius: '12px', height: 'fit-content', border: '1px solid var(--border-light)' }}>
                  <ArrowDownToLine size={32} color="white" />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Efecto Evaporativo</h4>
                  <p className="text-muted">En verano, la brisa constante sobre la piel acelera la evaporación del sudor, reduciendo la sensación térmica entre 5° y 8°C.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="how-it-works-media">
            <div className="glass-panel" style={{ padding: '1rem', position: 'relative', overflow: 'hidden', minHeight: '500px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div className="video-placeholder" style={{ textAlign: 'center' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'var(--bg-elevated)', zIndex: -1 }}></div>
                <div style={{ 
                  width: '100px', height: '100px', borderRadius: '50%', background: 'rgba(0,210,255,0.2)', 
                  display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem',
                  cursor: 'pointer', border: '1px solid var(--accent)' 
                }}>
                  <PlayCircle size={48} className="text-accent" />
                </div>
                <h3 style={{ color: 'white', marginBottom: '0.5rem' }}>Ver funcionamiento (Demo)</h3>
                <p className="tech-text">Reproducir Video</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
