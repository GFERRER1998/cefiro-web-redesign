import { Link } from 'react-router-dom';
import { ArrowRight, Calculator as CalcIcon, PhoneCall } from 'lucide-react';
import './Home.css';

const Hero = () => {
  return (
    <section className="hero-section">
      {/* Background Graphic Elements */}
      <div className="hero-bg-glow glow-1"></div>
      <div className="hero-bg-glow glow-2"></div>
      
      <div className="container hero-container">
        <div className="hero-content animate-fade-up">
          <div className="tech-badge">
            <span className="pulse-dot"></span>
            TECNOLOGÍA HVLS ARGENTINA
          </div>
          
          <h1 className="hero-title">
            <span className="text-gradient">Ventilación industrial</span><br />
            para grandes superficies
          </h1>
          
          <p className="hero-subtitle">
            Un solo ventilador puede cubrir <strong className="text-accent-gradient">hasta 1600 m²</strong>.<br />
            Reducí el calor, el consumo energético y mejorá el confort en depósitos, fábricas y espacios comerciales.
          </p>
          
          <div className="hero-cta-group">
            <a href="#calculadora" className="btn btn-primary btn-lg">
              <CalcIcon size={20} />
              Calcular ventilador para mi espacio
            </a>
            <div className="hero-secondary-ctas">
              <Link to="/productos" className="btn btn-outline">
                Ver ventiladores
                <ArrowRight size={18} />
              </Link>
              <Link to="/contacto" className="btn btn-accent">
                <PhoneCall size={18} />
                Hablar con un asesor
              </Link>
            </div>
          </div>
          
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">1600<span className="stat-unit">m²</span></span>
              <span className="stat-label">Cobertura máx.</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">7.3<span className="stat-unit">m</span></span>
              <span className="stat-label">Diámetro máx.</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">-6<span className="stat-unit">°C</span></span>
              <span className="stat-label">Sensación Térmica</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
