import { CheckCircle, TrendingDown } from 'lucide-react';

const SocialProof = () => {
  return (
    <section className="section bg-elevated">
      <div className="container">
        <div className="section-header text-center mb-6">
          <div className="tech-badge">CASOS REALES COMPROBADOS</div>
          <h2 className="text-gradient">No lo decimos nosotros, lo dicen los números.</h2>
          <p className="text-muted" style={{ maxWidth: '600px', margin: '1rem auto' }}>
            Transformamos galpones sofocantes y costosos en espacios de alto rendimiento laboral. 
            Estos son resultados auditados de instalaciones reales en Argentina.
          </p>
        </div>

        <div className="cases-grid grid-2" style={{ gap: '2rem' }}>
          
          {/* Case 1: Atlas Mayorista */}
          <div className="case-card glass-panel flex flex-col h-full" style={{ padding: '0', overflow: 'hidden' }}>
            <div className="case-header" style={{ padding: '2rem', background: 'rgba(0,102,255,0.05)', borderBottom: '1px solid var(--border-light)' }}>
              <h3 className="text-accent" style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Efectividad en Depósitos: Atlas Mayorista</h3>
              <p className="tech-text" style={{ color: 'white' }}>SUPERFICIE: 5000 m² | ALTURA: 12m</p>
            </div>
            
            <div className="case-body" style={{ padding: '2rem', flex: 1 }}>
              <div className="problem-statement mb-4">
                <h4 style={{ color: 'var(--text-muted)', fontSize: '0.9rem', textTransform: 'uppercase', marginBottom: '0.5rem' }}>El Problema Inicial</h4>
                <p>Calor extremo, aire estancado y 30 ventiladores chicos consumiendo energía las 24hs sin lograr confort para los operarios.</p>
              </div>

              <div className="solution-statement mb-4">
                <h4 style={{ color: 'var(--primary)', fontSize: '0.9rem', textTransform: 'uppercase', marginBottom: '0.5rem' }}>La Solución Céfiro</h4>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span className="stat-number" style={{ fontSize: '2rem' }}>4</span>
                  <span style={{ fontSize: '1.1rem', fontWeight: 600 }}>Equipos CF73/6HVLS Instalados</span>
                </div>
              </div>

              <div className="results-list" style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="result-item" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <TrendingDown className="text-accent" />
                  <strong>Sensación térmica reducida en 6°C</strong>
                </div>
                <div className="result-item" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <TrendingDown className="text-accent" />
                  <strong>Menor consumo eléctrico (Elimnación de 30 equipos axiales)</strong>
                </div>
                <div className="result-item" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <CheckCircle className="text-primary" />
                  <strong>Menos consumo en sistemas de climatización general</strong>
                </div>
                <div className="result-item" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <CheckCircle className="text-primary" />
                  <strong>Mayor productividad y retención de talento en la planta</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Case 2: Generic Manufacturing */}
          <div className="case-card glass-panel flex flex-col h-full" style={{ padding: '0', overflow: 'hidden' }}>
            <div className="case-header" style={{ padding: '2rem', background: 'rgba(0,210,255,0.05)', borderBottom: '1px solid var(--border-light)' }}>
              <h3 className="text-accent" style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Efectividad en Industria Metalúrgica</h3>
              <p className="tech-text" style={{ color: 'white' }}>SUPERFICIE: 1200 m² | ALTURA: 9m</p>
            </div>
            
            <div className="case-body" style={{ padding: '2rem', flex: 1 }}>
              <div className="problem-statement mb-4">
                <h4 style={{ color: 'var(--text-muted)', fontSize: '0.9rem', textTransform: 'uppercase', marginBottom: '0.5rem' }}>El Problema Inicial</h4>
                <p>Humo de soldadura estratificado en el techo y operarios sufriendo estrés térmico severo durante el verano.</p>
              </div>

              <div className="solution-statement mb-4">
                <h4 style={{ color: 'var(--primary)', fontSize: '0.9rem', textTransform: 'uppercase', marginBottom: '0.5rem' }}>La Solución Céfiro</h4>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span className="stat-number" style={{ fontSize: '2rem' }}>1</span>
                  <span style={{ fontSize: '1.1rem', fontWeight: 600 }}>Equipo CF61/6HVLS Instalado</span>
                </div>
              </div>

              <div className="results-list" style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="result-item" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <TrendingDown className="text-accent" />
                  <strong>Reemplazo de 25 ventiladores de pared defectuosos</strong>
                </div>
                <div className="result-item" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <CheckCircle className="text-primary" />
                  <strong>Dispersión efectiva de humos y gases pesados</strong>
                </div>
                <div className="result-item" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <CheckCircle className="text-primary" />
                  <strong>Retorno de Inversión (ROI) en 14 meses</strong>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default SocialProof;
