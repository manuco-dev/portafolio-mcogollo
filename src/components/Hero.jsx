import { Link } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero-section">
            <div className="hero-grid-bg" aria-hidden="true"></div>
            <div className="hero-bg-glow" aria-hidden="true"></div>

            <div className="container hero-container">
                <div className="hero-copy">
                    <div className="hero-status hero-anim hero-anim-1">
                        <span className="hero-status-dot" aria-hidden="true"></span>
                        <span>Disponible para proyectos y soporte IT</span>
                    </div>

                    <p className="hero-greeting hero-anim hero-anim-1">
                        Hola, soy Manuel Cogollo
                    </p>

                    <h1 className="hero-title hero-anim hero-anim-2">
                        Ingeniero de Sistemas, <br />
                        <span className="text-accent">Desarrollador y <br className="hero-br" />Soporte IT</span>
                    </h1>

                    <p className="hero-description hero-anim hero-anim-3">
                        Especialista en Soporte IT Nivel 2 y desarrollo de software potenciado por Inteligencia Artificial. Automatización con agentes de IA, continuidad operativa y soluciones robustas para el sector gobierno y privado.
                    </p>

                    <div className="hero-actions hero-anim hero-anim-4">
                        <a href="#portfolio" className="btn btn-primary">
                            <span>Ver Proyectos</span>
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <line x1="5" y1="12" x2="19" y2="12" />
                                <polyline points="12 5 19 12 12 19" />
                            </svg>
                        </a>
                        <Link to="/contact" className="btn btn-secondary">Hablemos</Link>
                    </div>

                    <ul className="hero-highlights hero-anim hero-anim-4" aria-label="Áreas clave">
                        <li>Sector Gobierno &amp; Privado</li>
                        <li>Soporte Nivel 2 · ITIL</li>
                        <li>Automatización con IA</li>
                    </ul>
                </div>

                <figure className="hero-photo">
                    <div className="hero-photo-frame">
                        <img
                            src="/manuel-retrato.webp"
                            alt="Retrato de Manuel Cogollo"
                            width="760"
                            height="950"
                            fetchPriority="high"
                        />
                        <figcaption className="hero-photo-badge">
                            <span className="hero-photo-badge-dot" aria-hidden="true"></span>
                            <span>Ing. de Sistemas · +5 años exp.</span>
                        </figcaption>
                    </div>
                </figure>
            </div>
        </section>
    );
};

export default Hero;
