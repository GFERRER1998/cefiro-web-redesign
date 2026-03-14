import { Link } from 'react-router-dom';
import './Layout.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <h3 className="logo-text" style={{ marginBottom: '1rem' }}>CÉFIRO</h3>
            <p>
              Ventilación industrial de alto rendimiento. Soluciones HVLS fabricadas en Argentina con tecnología de vanguardia para grandes superficies.
            </p>
            <p className="tech-text">SOPORTE TÉCNICO NACIONAL</p>
          </div>
          
          <div className="footer-col">
            <h4>Navegación</h4>
            <ul className="footer-links">
              <li><Link to="/">Inicio</Link></li>
              <li><Link to="/productos">Productos</Link></li>
              <li><Link to="/como-funciona">Cómo Funciona</Link></li>
              <li><Link to="/casos-de-exito">Casos Reales</Link></li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h4>Aplicaciones</h4>
            <ul className="footer-links">
              <li><Link to="/aplicaciones/depositos">Depósitos</Link></li>
              <li><Link to="/aplicaciones/industria">Industria</Link></li>
              <li><Link to="/aplicaciones/gimnasios">Gimnasios</Link></li>
              <li><Link to="/aplicaciones/agricultura">Agricultura</Link></li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h4>Contacto</h4>
            <ul className="footer-links">
              <li>info@cefiro.com.ar</li>
              <li>Buenos Aires, Argentina</li>
              <li>
                <Link to="/contacto" className="text-accent-gradient">
                  Solicitar Asesoría &rarr;
                </Link>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Céfiro Ventilación Industrial. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
