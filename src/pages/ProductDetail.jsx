import { useParams, Link } from 'react-router-dom';
import { Download, CheckCircle, ArrowLeft, Ruler, Wind, Zap, Box } from 'lucide-react';
import './Products.css';

const productDB = {
  'CF73-6': {
    title: 'CF73/6HVLS',
    desc: 'El ventilador insignia de Céfiro, diseñado para maximizar el flujo de aire en los espacios industriales más grandes de Argentina. Ideal para centros logísticos, instalaciones de manufactura pesada y gimnasios de gran escala.',
    specs: {
      diamentro: '7.3 m (24 ft)',
      cobertura: 'Hasta 1600 m²',
      consumo: '1.5 kW/h',
      potencia_motor: '2.0 HP',
      velocidad_max: '55 RPM',
      altura_minima: '6.5 metros',
      peso: '125 kg',
      nivel_sonoro: '< 45 dBA (Extra Silencioso)'
    },
    benefits: [
      'Reemplaza hasta 40 ventiladores axiales convencionales',
      'Motor motorreductor SEW Eurodrive de origen alemán',
      'Palas de aluminio extruido grado aeronáutico',
      'Controlador VFD configurable (Variador de frecuencia)'
    ]
  },
  'CF61-6': {
    title: 'CF61/6HVLS',
    desc: 'Equilibrio perfecto entre rendimiento y adaptabilidad. Diseñado para espacios con alturas medias y requerimientos intensivos de circulación de aire.',
    specs: {
      diamentro: '6.1 m (20 ft)',
      cobertura: 'Hasta 1200 m²',
      consumo: '1.5 kW/h',
      potencia_motor: '2.0 HP',
      velocidad_max: '65 RPM',
      altura_minima: '5.5 metros',
      peso: '110 kg',
      nivel_sonoro: '< 45 dBA'
    },
    benefits: [
      'Reemplaza hasta 30 ventiladores axiales',
      'Ideal para plantas de ensamblaje e industria alimenticia',
      'Libre de mantenimiento (lubricación de por vida)',
      'Instalación rápida en perfilería estándar'
    ]
  },
  'CF49-6': {
    title: 'CF49/6HVLS',
    desc: 'Alta eficiencia para áreas industriales concentradas o espacios comerciales amplios.',
    specs: {
      diamentro: '4.9 m (16 ft)',
      cobertura: 'Hasta 800 m²',
      consumo: '1.1 kW/h',
      potencia_motor: '1.5 HP',
      velocidad_max: '85 RPM',
      altura_minima: '4.5 metros',
      peso: '95 kg',
      nivel_sonoro: '< 40 dBA'
    },
    benefits: [
      'Consumo energético comparable a un electrodoméstico pequeño',
      'Perfil aerodinámico de alta eficiencia',
      'Integración con sistemas BMS y detectores de humo'
    ]
  },
  'CF36-6': {
    title: 'CF36/6HVLS',
    desc: 'El modelo más compacto de la línea industrial. Apto para supermercados, concesionarias y gimnasios donde el espacio vertical es limitado.',
    specs: {
      diamentro: '3.6 m (12 ft)',
      cobertura: 'Hasta 400 m²',
      consumo: '0.75 kW/h',
      potencia_motor: '1.0 HP',
      velocidad_max: '105 RPM',
      altura_minima: '3.5 metros',
      peso: '80 kg',
      nivel_sonoro: '< 40 dBA'
    },
    benefits: [
      'Operación ultra silenciosa',
      'Estética premium personalizable (color)',
      'Apto para techos bajos comerciales'
    ]
  }
};

const ProductDetail = () => {
  const { id } = useParams();
  const product = productDB[id] || productDB['CF73-6']; // Fallback to flagship

  return (
    <div className="section" style={{ paddingTop: 'calc(var(--nav-height) + 2rem)' }}>
      <div className="container">
        
        <Link to="/productos" className="tech-text" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', textDecoration: 'none' }}>
          <ArrowLeft size={16} /> VOLVER A PRODUCTOS
        </Link>
        
        <div className="product-layout" style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '4rem', alignItems: 'start' }}>
          
          {/* Main Info */}
          <div className="product-main-info">
            <div className="title-area" style={{ marginBottom: '3rem' }}>
              <div className="tech-badge mb-2">FICHA TÉCNICA OFICIAL</div>
              <h1 className="text-gradient" style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>Modelo {product.title}</h1>
              <p className="text-muted" style={{ fontSize: '1.2rem', lineHeight: '1.6' }}>{product.desc}</p>
            </div>

            <h2 className="text-primary" style={{ marginBottom: '1.5rem', fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Ruler className="text-primary" /> Especificaciones Principales
            </h2>
            
            <div className="specs-grid" style={{ 
              display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', 
              gap: '1rem', marginBottom: '3rem' 
            }}>
              
              <div className="glass-panel" style={{ padding: '1.5rem' }}>
                <span className="text-muted" style={{ display: 'block', fontSize: '0.85rem', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Diámetro Total</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Ruler size={18} className="text-accent" />
                  <strong style={{ fontSize: '1.2rem', color: 'white' }}>{product.specs.diamentro}</strong>
                </div>
              </div>

              <div className="glass-panel" style={{ padding: '1.5rem' }}>
                <span className="text-muted" style={{ display: 'block', fontSize: '0.85rem', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Súperficie Cubierta</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Wind size={18} className="text-accent" />
                  <strong style={{ fontSize: '1.2rem', color: 'white' }}>{product.specs.cobertura}</strong>
                </div>
              </div>

              <div className="glass-panel" style={{ padding: '1.5rem' }}>
                <span className="text-muted" style={{ display: 'block', fontSize: '0.85rem', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Consumo Eléctrico</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Zap size={18} className="text-accent" />
                  <strong style={{ fontSize: '1.2rem', color: 'white' }}>{product.specs.consumo}</strong>
                </div>
              </div>

              <div className="glass-panel" style={{ padding: '1.5rem' }}>
                <span className="text-muted" style={{ display: 'block', fontSize: '0.85rem', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Peso del Equipo</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Box size={18} className="text-accent" />
                  <strong style={{ fontSize: '1.2rem', color: 'white' }}>{product.specs.peso}</strong>
                </div>
              </div>

            </div>

            <div className="glass-panel" style={{ padding: '2rem', marginBottom: '3rem' }}>
              <h3 style={{ marginBottom: '1.5rem', color: 'white' }}>Datos de Instalación y Operación</h3>
              <ul className="tech-list" style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <li style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem' }}>
                  <span className="text-muted">Potencia del Motor</span> <strong className="text-accent">{product.specs.potencia_motor}</strong>
                </li>
                <li style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem' }}>
                  <span className="text-muted">Velocidad Máxima</span> <strong className="text-accent">{product.specs.velocidad_max}</strong>
                </li>
                <li style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem' }}>
                  <span className="text-muted">Altura Mínima Requerida</span> <strong className="text-accent">{product.specs.altura_minima}</strong>
                </li>
                <li style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem' }}>
                  <span className="text-muted">Nivel Sonoro</span> <strong className="text-accent">{product.specs.nivel_sonoro}</strong>
                </li>
              </ul>
            </div>

            <div className="benefits-section">
              <h3 style={{ marginBottom: '1.5rem', color: 'white' }}>Beneficios Clave</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {product.benefits.map((benefit, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                    <CheckCircle className="text-primary" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span style={{ fontSize: '1.1rem', color: 'var(--text-muted)' }}>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Sidebar CTA */}
          <div className="product-sidebar">
            <div className="glass-panel" style={{ padding: '2rem', position: 'sticky', top: '100px' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'white' }}>Adquirir Equipo</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                
                <Link to="/contacto" className="btn btn-primary" style={{ width: '100%' }}>
                  Solicitar Cotización Formal
                </Link>
                
                <button className="btn btn-outline" style={{ width: '100%' }}>
                  <Download size={18} /> Descargar Ficha Técnica PDF
                </button>
                
                <button className="btn btn-outline" style={{ width: '100%' }}>
                  <Download size={18} /> Descargar Planos CAD / BIM
                </button>

              </div>
              <p className="text-muted" style={{ fontSize: '0.85rem', marginTop: '1.5rem', textAlign: 'center' }}>
                Incluye manual de instalación, esquema de cobertura y garantía oficial.
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default ProductDetail;
