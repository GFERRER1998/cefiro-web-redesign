import { useState } from 'react';
import { ArrowRight, Zap, Thermometer, Wind, Calculator as CalcIcon } from 'lucide-react';

const Calculator = () => {
  const [surface, setSurface] = useState(1000);
  const [calculating, setCalculating] = useState(false);
  const [result, setResult] = useState(null);

  const handleCalculate = (e) => {
    e.preventDefault();
    setCalculating(true);
    
    // Simulate calculation delay for effect
    setTimeout(() => {
      let fans = Math.ceil(surface / 1200);
      let model = fans > 1 || surface > 1200 ? 'CF73/6' : 'CF49/6';
      if (surface < 500) model = 'CF36/6';
      
      setResult({
        fans,
        model,
        oldFans: Math.ceil(surface / 40),
        savings: '60%',
        coverage: surface > 1600 ? '1600m² por unidad' : `${surface}m²`
      });
      setCalculating(false);
    }, 800);
  };

  return (
    <section id="calculadora" className="section bg-elevated">
      <div className="container">
        <div className="section-header text-center">
          <h2 className="text-gradient">Retorno Económico y Ahorro</h2>
          <p className="text-muted" style={{ maxWidth: '600px', margin: '1rem auto' }}>
            La ventilación tradicional consume mucho y rinde poco. Calculá la diferencia exacta 
            que un sistema HVLS puede hacer en tu factura eléctrica y en la calidad del aire.
          </p>
        </div>

        <div className="calc-grid grid-2" style={{ marginTop: '3rem' }}>
          {/* Input Form */}
          <div className="glass-panel p-6">
            <h3 className="mb-4">Calculá tu ventilación</h3>
            <form onSubmit={handleCalculate} className="calc-form">
              <div className="form-group">
                <label>Tipo de espacio</label>
                <select className="form-input">
                  <option>Depósito / Almacén</option>
                  <option>Fábrica / Industria</option>
                  <option>Gimnasio / Club</option>
                  <option>Supermercado / Mayorista</option>
                </select>
              </div>
              
              <div className="form-group">
                <label>Superficie a ventilar (m²)</label>
                <input 
                  type="number" 
                  className="form-input" 
                  value={surface} 
                  onChange={(e) => setSurface(e.target.value)}
                  min="50"
                  step="50"
                  required 
                />
              </div>

              <div className="grid-2" style={{ gap: '1rem' }}>
                <div className="form-group">
                  <label>Altura (m)</label>
                  <input type="number" className="form-input" defaultValue="8" min="4" />
                </div>
                <div className="form-group">
                  <label>Temperatura prom. (°C)</label>
                  <input type="number" className="form-input" defaultValue="32" />
                </div>
              </div>

              <button type="submit" className="btn btn-primary w-full mt-4" disabled={calculating}>
                {calculating ? 'Calculando...' : 'Enviar cálculo de ventilación'}
              </button>
            </form>
          </div>

          {/* Result Panel */}
          <div className={`calc-result glass-panel p-6 ${result ? 'has-result' : ''}`}>
            {result ? (
              <div className="result-content animate-fade-up">
                <div className="tech-badge mb-2">RESULTADO AUTOMÁTICO</div>
                <h3 className="text-accent-gradient mb-4">Recomendación Céfiro</h3>
                
                <div className="result-main-stat">
                  <span className="big-number">{result.fans}</span>
                  <span className="big-text">Ventilador{result.fans > 1 ? 'es' : ''} Modelo {result.model}</span>
                </div>

                <div className="comparison-box mt-4">
                  <div className="comp-item before">
                    <span className="comp-label text-muted">Sistema Actual:</span>
                    <span className="comp-value">{result.oldFans} ventiladores chicos</span>
                  </div>
                  <div className="comp-item after">
                    <span className="comp-label text-accent">Con Céfiro:</span>
                    <span className="comp-value">{result.fans} equipo{result.fans > 1 ? 's' : ''} HVLS</span>
                  </div>
                </div>

                <div className="benefits-grid grid-3 mt-4">
                  <div className="benefit-card">
                    <Zap className="benefit-icon" />
                    <strong>{result.savings} menos</strong>
                    <span>consumo eléctrico</span>
                  </div>
                  <div className="benefit-card">
                    <Wind className="benefit-icon" />
                    <strong>Mejor</strong>
                    <span>circulación de aire</span>
                  </div>
                  <div className="benefit-card">
                    <Thermometer className="benefit-icon" />
                    <strong>-6°C</strong>
                    <span>sensación térmica</span>
                  </div>
                </div>

                <a href="#contacto" className="btn btn-accent w-full mt-6">
                  Recibir asesoramiento técnico <ArrowRight size={18} />
                </a>
              </div>
            ) : (
              <div className="empty-state">
                <CalcIcon size={48} className="text-muted" style={{ opacity: 0.3, marginBottom: '1rem' }} />
                <h4 className="text-muted">Esperando datos...</h4>
                <p className="text-muted text-sm mt-2">
                  Ingresa las medidas de tu espacio para obtener una recomendación de equipos y el ahorro proyectado.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Calculator;
