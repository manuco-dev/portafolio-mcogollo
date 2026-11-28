import { Link } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero-section">
            <div className="container hero-container">
                <div className="hero-copy">
                    <h2 className="hero-greeting hero-anim hero-anim-1">
                        Hola, soy Manuel
                    </h2>
                    <h1 className="hero-title hero-anim hero-anim-2">
                        Ingeniero de Sistemas <br />
                        <span className="text-accent">Desarrollador y <br className="hero-br" />Soporte IT</span>
                    </h1>
                    <p className="hero-description hero-anim hero-anim-3">
                        Especialista en Soporte IT Nivel 2 y desarrollo de software potenciado por Inteligencia Artificial. Automatización con agentes de IA, soporte avanzado y soluciones robustas para el sector gobierno y privado.
                    </p>
                    <div className="hero-actions hero-anim hero-anim-4">
                        <a href="#portfolio" className="btn btn-primary">Ver Proyectos</a>
                        <Link to="/contact" className="btn btn-secondary">Hablemos</Link>
                    </div>
                </div>

                <figure className="hero-photo">
                    <img
                        src="/manuel-retrato.webp"
                        alt="Retrato de Manuel Cogollo"
                        width="760"
                        height="950"
                        fetchPriority="high"
                    />
                </figure>
            </div>
            <div className="hero-bg-glow"></div>
        </section>
    );
};

export default Hero;
