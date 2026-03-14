import { Link } from 'react-router-dom';
import { BookOpen, FileText, ArrowRight } from 'lucide-react';

const Guide = () => {
  const articles = [
    {
      title: 'Cómo ventilar un galpón industrial eficientemente',
      category: 'Técnico',
      readTime: '6 min',
      desc: 'Análisis profundo sobre la estratificación térmica inversa, el efecto Coandă en naves metálicas y cálculos de renovaciones por hora (ACH) según normas OSHA y ASHRAE.'
    },
    {
      title: '¿Cuántos ventiladores necesita un depósito logístico?',
      category: 'Cálculos',
      readTime: '4 min',
      desc: 'Guía práctica para dimensionar el diámetro y la cantidad de equipos HVLS en base a los metros cuadrados, la altura de las estanterías y los obstáculos en el suelo.'
    },
    {
      title: 'Ventilación estratégica para gimnasios de gran escala',
      category: 'Casos de Uso',
      readTime: '5 min',
      desc: 'Evite la condensación en los espejos, el olor a humedad y los pisos resbaladizos reduciendo drásticamente la factura eléctrica del aire acondicionado.'
    },
    {
      title: 'Cómo combatir el estrés térmico en fábricas y líneas de ensamblaje',
      category: 'Seguridad Laboral',
      readTime: '8 min',
      desc: 'Impacto metabólico y cognitivo del calor extremo en operarios (índice TGBH). Estrategias de refrigeración evaporativa mediante flujos de aire controlados a nivel de suelo.'
    }
  ];

  return (
    <div className="section" style={{ paddingTop: 'calc(var(--nav-height) + 2rem)' }}>
      <div className="container" style={{ marginBottom: '4rem' }}>
        <h1 className="text-gradient" style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>Guía de Ventilación Industrial</h1>
        <p className="text-muted" style={{ fontSize: '1.2rem', maxWidth: '750px' }}>
          Recursos técnicos, investigaciones y metodologías aplicadas para profesionales, ingenieros y mantenedores de planta.
        </p>
      </div>

      <div className="container">
        <div className="grid-2">
          
          {articles.map((article, idx) => (
            <div key={idx} className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <span className="tech-badge" style={{ marginBottom: '0', fontSize: '0.75rem', padding: '0.3rem 0.8rem' }}>
                  {article.category}
                </span>
                <span className="text-muted" style={{ fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <BookOpen size={14} /> {article.readTime}
                </span>
              </div>
              
              <h2 style={{ fontSize: '1.5rem', color: 'white', marginBottom: '1rem', lineHeight: '1.4' }}>
                {article.title}
              </h2>
              
              <p className="text-muted" style={{ marginBottom: '2rem', flex: 1 }}>
                {article.desc}
              </p>
              
              <button className="btn btn-outline" style={{ alignSelf: 'flex-start' }}>
                Leer Artículo Completo <ArrowRight size={18} />
              </button>
            </div>
          ))}

        </div>

        <div className="glass-panel" style={{ marginTop: '4rem', padding: '3rem', textAlign: 'center', background: 'rgba(0,102,255,0.05)', border: '1px solid var(--primary)' }}>
          <FileText size={48} className="text-primary" style={{ margin: '0 auto 1.5rem' }} />
          <h2 style={{ fontSize: '2rem', color: 'white', marginBottom: '1rem' }}>Reciba actualizaciones técnicas</h2>
          <p className="text-muted" style={{ marginBottom: '2rem' }}>
            Suscríbase para recibir nuevos manuales, fichas técnicas actualizadas (PDF) y casos de estudio 
            directamente en su correo profesional.
          </p>
          <div style={{ display: 'flex', gap: '1rem', maxWidth: '500px', margin: '0 auto' }}>
            <input type="email" placeholder="email@empresa.com" className="form-input" style={{ flex: 1 }} />
            <button className="btn btn-primary">Suscribirme</button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Guide;
