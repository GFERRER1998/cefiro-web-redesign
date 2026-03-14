import { Link } from 'react-router-dom';
import { Package, Factory, Dumbbell, Tractor, ArrowRight, ShieldCheck, TrendingDown } from 'lucide-react';

const Applications = () => {
  const industries = [
    {
      id: 'depositos',
      icon: <Package size={48} className="text-primary" />,
      title: 'Ventiladores para Depósitos y Logística',
      problems: ['Calor acumulado en techos', 'Estratificación térmica', 'Humedad en mercadería y pisos mojados'],
      benefits: ['Mejor confort para autoelevadoristas', 'Menor consumo de climatización general', 'Secado rápido de condensación'],
      desc: 'Evite la pérdida de producto por condensación y mantenga el aire en constante movimiento en pasillos estrechos.'
    },
    {
      id: 'industria',
      icon: <Factory size={48} className="text-accent" />,
      title: 'Ventiladores para Industria y Fábricas',
      problems: ['Estrés térmico en operarios cerca de maquinaria', 'Humos de soldadura y procesos suspendidos'],
      benefits: ['Dispersión de gases nocivos', 'Incremento medible en productividad', 'Reducción de ausentismo laboral'],
      desc: 'Sistemas robustos que resisten ambientes hostiles 24/7 sin mantenimiento.'
    },
    {
      id: 'gimnasios',
      icon: <Dumbbell size={48} className="text-primary" />,
      title: 'Ventiladores para Gimnasios y Clubes',
      problems: ['Aire denso y olor a sudor', 'Saturación térmica en horas pico', 'Altos costos de Aire Acondicionado'],
      benefits: ['Efecto brisa natural constante', 'Funcionamiento ultra silencioso (<40dBa)', 'Aire siempre renovado'],
      desc: 'Mejore la experiencia del socio combinando nuestros equipos HVLS con el A/C existente para bajar su termostato.'
    },
    {
      id: 'agricultura',
      icon: <Tractor size={48} className="text-accent" />,
      title: 'Ventilación para Agricultura y Tambos',
      problems: ['Estrés calórico en ganado lechero', 'Aves agrupadas buscando aire', 'Amortización lenta'],
      benefits: ['Aumento de producción lechera/avícola', 'Reducción de insectos y amoníaco', 'Secado de camas de compost'],
      desc: 'Sistemas diseñados con grado de protección IP para lavado constante y resistencia a alta humedad.'
    }
  ];

  return (
    <div className="section" style={{ paddingTop: 'calc(var(--nav-height) + 2rem)' }}>
      <div className="container" style={{ marginBottom: '4rem' }}>
        <h1 className="text-gradient" style={{ fontSize: '3rem', marginBottom: '1rem' }}>Soluciones por Industria</h1>
        <p className="text-muted" style={{ fontSize: '1.2rem', maxWidth: '750px' }}>
          La línea Céfiro no es un simple ventilador, es una solución de ingeniería térmica 
          adaptable a los desafíos específicos de cada sector productivo y comercial.
        </p>
      </div>

      <div className="container">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          
          {industries.map(ind => (
            <div key={ind.id} id={ind.id} className="glass-panel" style={{ padding: '3rem', display: 'flex', gap: '3rem', alignItems: 'center' }}>
              
              <div style={{ flex: '0 0 120px', textAlign: 'center' }}>
                <div style={{ background: 'rgba(255,255,255,0.03)', width: '120px', height: '120px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                  {ind.icon}
                </div>
              </div>

              <div style={{ flex: 1 }}>
                <h2 style={{ color: 'white', marginBottom: '1rem', fontSize: '2rem' }}>{ind.title}</h2>
                <p className="text-muted" style={{ marginBottom: '2rem', fontSize: '1.1rem' }}>{ind.desc}</p>
                
                <div className="grid-2" style={{ gap: '2rem' }}>
                  <div>
                    <h4 style={{ color: 'var(--text-muted)', textTransform: 'uppercase', fontSize: '0.85rem', marginBottom: '1rem' }}>Problemas que resuelve</h4>
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                      {ind.problems.map((prob, i) => (
                        <li key={i} style={{ display: 'flex', gap: '0.5rem', color: 'var(--text-main)', fontSize: '0.95rem' }}>
                          <TrendingDown size={18} className="text-primary" style={{ flexShrink: 0 }} /> {prob}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 style={{ color: 'var(--text-muted)', textTransform: 'uppercase', fontSize: '0.85rem', marginBottom: '1rem' }}>Beneficios Inmediatos</h4>
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                      {ind.benefits.map((ben, i) => (
                        <li key={i} style={{ display: 'flex', gap: '0.5rem', color: 'var(--text-main)', fontSize: '0.95rem' }}>
                          <ShieldCheck size={18} className="text-accent" style={{ flexShrink: 0 }} /> {ben}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <div style={{ marginTop: '2.5rem' }}>
                  <Link to="/contacto" className="btn btn-outline">
                    Solicitar asesoramiento para {ind.id} <ArrowRight size={18} />
                  </Link>
                </div>
              </div>

            </div>
          ))}

        </div>
      </div>
    </div>
  );
};

export default Applications;
