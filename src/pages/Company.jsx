import { ArrowRight, Globe, TrendingUp, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';

const Company = () => {
  return (
    <div className="section" style={{ paddingTop: 'calc(var(--nav-height) + 2rem)' }}>
      <div className="container">
        
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="tech-badge mb-2">SOBRE CÉFIRO</div>
          <h1 className="text-gradient" style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>
            Innovación Argentina en Movimiento de Aire
          </h1>
          <p className="text-muted" style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.2rem' }}>
            Desde nuestra fundación, nos propusimos democratizar la tecnología HVLS 
            (High Volume, Low Speed) en el país, ofreciendo una solución de calidad internacional con soporte local.
          </p>
        </div>

        <div className="glass-panel" style={{ padding: '0', overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: '3rem', marginBottom: '6rem' }}>
          
          <div style={{ padding: '4rem', display: 'flex', gap: '4rem', alignItems: 'center', flexWrap: 'wrap' }}>
            
            <div style={{ flex: '1 1 400px' }}>
              <h2 className="text-primary" style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Nuestra Historia</h2>
              <p style={{ color: 'var(--text-main)', fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '1rem' }}>
                La historia de Céfiro nace de una observación directa. Nuestro fundador, durante sus viajes por 
                Estados Unidos y Europa, conoció los mega-ventiladores HVLS operando en gigantescos centros logísticos 
                e instalaciones industriales de primer mundo. El contraste con los sofocantes galpones sudamericanos era evidente.
              </p>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '1rem' }}>
                Con la visión de importar el concepto pero fabricarlo localmente para asegurar disponibilidad de repuestos 
                y costos adaptados a nuestra realidad, inició un proceso de I+D. Después de años de pruebas exhaustivas, 
                simulaciones termodinámicas en <strong className="text-accent">software Autodesk Inventor</strong> y pruebas de campo rigurosas, 
                nació la primera línea de ventiladores gigantes fabricada 100% en Argentina.
              </p>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.8' }}>
                Hoy, integramos componentes de primera línea mundial, como los <strong className="text-primary">motrorreductores SEW Eurodrive</strong> y 
                variadores de frecuencia de última generación, con ingeniería y mano de obra argentina calificada.
              </p>
            </div>

            <div style={{ flex: '1 1 300px', background: 'rgba(255,255,255,0.03)', padding: '2rem', borderRadius: '16px', border: '1px solid var(--border-light)' }}>
              <h3 style={{ marginBottom: '1.5rem', color: 'white' }}>El ADN Céfiro</h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <Globe className="text-accent" style={{ flexShrink: 0 }} />
                  <div>
                    <strong style={{ display: 'block', color: 'white', marginBottom: '0.2rem' }}>Componentes Globales, Armado Local</strong>
                    <span className="text-muted" style={{ fontSize: '0.9rem' }}>Ingeniería de clase mundial con disponibilidad de repuestos siempre garantizada en el país.</span>
                  </div>
                </li>
                <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <Cpu className="text-accent" style={{ flexShrink: 0 }} />
                  <div>
                    <strong style={{ display: 'block', color: 'white', marginBottom: '0.2rem' }}>I+D Constante</strong>
                    <span className="text-muted" style={{ fontSize: '0.9rem' }}>Diseño iterativo mediante simulaciones CFD para maximizar la eficiencia hidrodinámica de los perfiles.</span>
                  </div>
                </li>
                <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <TrendingUp className="text-accent" style={{ flexShrink: 0 }} />
                  <div>
                    <strong style={{ display: 'block', color: 'white', marginBottom: '0.2rem' }}>Retorno de Inversión Demostrable</strong>
                    <span className="text-muted" style={{ fontSize: '0.9rem' }}>No vendemos viento, vendemos ahorros operativos y confort medible.</span>
                  </div>
                </li>
              </ul>
            </div>

          </div>
        </div>

        <div style={{ textAlign: 'center', background: 'var(--bg-elevated)', padding: '4rem 2rem', borderRadius: '16px', border: '1px solid var(--primary)' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: 'white' }}>¿Listo para modernizar tu planta?</h2>
          <p className="text-muted" style={{ marginBottom: '2rem', fontSize: '1.1rem' }}>
            Ingenieros y asesores técnicos están listos para analizar tus planos y recomendar la distribución ideal.
          </p>
          <Link to="/contacto" className="btn btn-primary btn-lg">
            Hablar con un ingeniero <ArrowRight size={18} />
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Company;
