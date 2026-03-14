import { Link } from 'react-router-dom';
import { Wind, ArrowRight, Zap, Factory, ShoppingCart } from 'lucide-react';
import './Products.css';

const Products = () => {
  const modelsHVLS = [
    { id: 'CF73-6', title: 'CF73/6HVLS', diametro: '7.3m', coverage: '1600 m²', description: 'El equipo de mayor envergadura para espacios gigantes.' },
    { id: 'CF61-6', title: 'CF61/6HVLS', diametro: '6.1m', coverage: '1200 m²', description: 'Equilibrio perfecto entre cobertura y adaptabilidad.' },
    { id: 'CF49-6', title: 'CF49/6HVLS', diametro: '4.9m', coverage: '800 m²', description: 'Alta rotación para áreas manufactureras moderadas.' },
    { id: 'CF36-6', title: 'CF36/6HVLS', diametro: '3.6m', coverage: '400 m²', description: 'Comercial/Industrial ligero, bajo nivel sonoro.' }
  ];

  return (
    <div className="section products-hub" style={{ paddingTop: 'calc(var(--nav-height) + 2rem)' }}>
      {/* Header */}
      <div className="container" style={{ marginBottom: '4rem' }}>
        <h1 className="text-gradient" style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>
          Tecnología en Movimiento de Aire
        </h1>
        <p className="text-muted" style={{ fontSize: '1.2rem', maxWidth: '700px' }}>
          Soluciones integrales de ventilación industrial fabricadas en Argentina. 
          Diseñadas para maximizar el confort y minimizar el costo operativo operativo en cualquier superficie.
        </p>
      </div>

      <div className="container">
        {/* HVLS Ventialtors Category */}
        <div className="category-section" style={{ marginBottom: '6rem' }}>
          <div className="category-header" style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
            <div className="icon-box" style={{ background: 'var(--primary)', padding: '1rem', borderRadius: '12px' }}>
              <Wind size={32} color="white" />
            </div>
            <div>
              <h2 className="text-primary" style={{ fontSize: '2rem' }}>Ventiladores HVLS</h2>
              <p className="tech-text" style={{ color: 'var(--text-muted)' }}>High Volume, Low Speed • Máxima Cobertura</p>
            </div>
          </div>

          <div className="grid-2">
            {modelsHVLS.map(model => (
              <div key={model.id} className="glass-panel product-card" style={{ padding: '0', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                <div style={{ padding: '2rem 2rem 1.5rem', background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid var(--border-light)' }}>
                  <h3 style={{ fontSize: '1.8rem', color: 'white', marginBottom: '0.5rem' }}>Modelo {model.title}</h3>
                  <p className="text-muted">{model.description}</p>
                </div>
                
                <div style={{ padding: '2rem', flex: 1 }}>
                  <div style={{ display: 'flex', gap: '2rem', marginBottom: '2rem' }}>
                    <div>
                      <span className="text-muted" style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.2rem', textTransform: 'uppercase' }}>Diámetro</span>
                      <strong className="text-accent" style={{ fontSize: '1.5rem' }}>{model.diametro}</strong>
                    </div>
                    <div>
                      <span className="text-muted" style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.2rem', textTransform: 'uppercase' }}>Cobertura</span>
                      <strong className="text-accent" style={{ fontSize: '1.5rem' }}>{model.coverage}</strong>
                    </div>
                  </div>
                  
                  <Link to={`/productos/${model.id}`} className="btn btn-outline" style={{ width: '100%' }}>
                    Ver ficha técnica completa <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Other Categories */}
        <h2 className="text-gradient" style={{ marginBottom: '2rem' }}>Otras Soluciones Industriales</h2>
        <div className="grid-3" style={{ marginBottom: '4rem' }}>
          
          <div className="glass-panel flex flex-col items-center justify-center text-center p-6" style={{ padding: '3rem 2rem' }}>
            <Factory size={48} className="text-muted" style={{ marginBottom: '1.5rem' }} />
            <h3 style={{ marginBottom: '1rem', color: 'white' }}>Extractores de Techo y Pared</h3>
            <p className="text-muted" style={{ marginBottom: '2rem' }}>Evacuación rápida de aire caliente, polvo y humos en naves industriales.</p>
            <button className="btn btn-outline" style={{ marginTop: 'auto' }}>Consultar Modelos</button>
          </div>

          <div className="glass-panel flex flex-col items-center justify-center text-center p-6" style={{ padding: '3rem 2rem' }}>
            <Wind size={48} className="text-muted" style={{ marginBottom: '1.5rem' }} />
            <h3 style={{ marginBottom: '1rem', color: 'white' }}>Ventiladores Axiales</h3>
            <p className="text-muted" style={{ marginBottom: '2rem' }}>Corrientes de aire dirigidas de alta velocidad para enfriamiento focalizado de maquinaria u operarios.</p>
            <button className="btn btn-outline" style={{ marginTop: 'auto' }}>Consultar Modelos</button>
          </div>

          <div className="glass-panel flex flex-col items-center justify-center text-center p-6" style={{ padding: '3rem 2rem' }}>
            <Zap size={48} className="text-muted" style={{ marginBottom: '1.5rem' }} />
            <h3 style={{ marginBottom: '1rem', color: 'white' }}>Cortinas de Aire</h3>
            <p className="text-muted" style={{ marginBottom: '2rem' }}>Barrera térmica invisible para control de temperatura e ingreso de insectos en accesos.</p>
            <button className="btn btn-outline" style={{ marginTop: 'auto' }}>Consultar Modelos</button>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Products;
