import { m } from 'motion/react';
import { fadeUp, stagger } from '../motion';
import SectionHeader from './SectionHeader';
import './Portfolio.css';

const projects = [
    {
        title: "Concurso PGN",
        category: "Web App · Educación",
        domain: "concursopgn.online",
        description: "Plataforma interactiva de estudio para el concurso de méritos de la Procuraduría: rutas por cargo, módulos estructurados y simulacros.",
        tags: ["React", "Rutas de estudio", "Simulacros"],
        image: "/concurso-pgn.webp",
        link: "https://www.concursopgn.online/",
        featured: true
    },
    {
        title: "Concurso DIAN",
        category: "Web App · Educación",
        domain: "concursodian.online",
        description: "Entorno de preparación por OPEC con banco de preguntas, guías oficiales y seguimiento del progreso.",
        tags: ["Web App", "EdTech", "UX Responsive"],
        image: "/concurso-dian.webp",
        link: "https://www.concursodian.online/"
    },
    {
        title: "Distribuciones JK",
        category: "Sitio Web · Construcción",
        domain: "distribucionesjk.com",
        description: "Sitio comercial de materiales de construcción y ferretería con cotización directa y opciones de financiación.",
        tags: ["Catálogo", "Conversión", "WhatsApp"],
        image: "/distribuciones-jk.webp",
        link: "https://www.distribucionesjk.com/"
    },
    {
        title: "Distribuciones VIP",
        category: "E-commerce · Retail",
        domain: "distribucionesvip.com",
        description: "Vitrina digital de tecnología, electrodomésticos y hogar con catálogo organizado por líneas de producto.",
        tags: ["Retail", "Catálogo Web", "SEO"],
        image: "/distribuciones-vip.webp",
        link: "https://www.distribucionesvip.com/"
    },
    {
        title: "MIS - IA (Prueba Firma)",
        category: "Web App · Productividad IA",
        domain: "prueba-firma.netlify.app",
        description: "Herramienta interna para soporte TI que agiliza la generación de soluciones de tickets, plantillas y firmas.",
        tags: ["Soporte IT", "Plantillas", "Automatización"],
        image: "/prueba-firma.png",
        link: "https://prueba-firma.netlify.app/"
    }
];

const Portfolio = () => {
    return (
        <section id="portfolio" className="section portfolio-section">
            <div className="container">
                <SectionHeader
                    eyebrow="TRABAJO RECIENTE"
                    title="Proyectos Destacados"
                    description="Aplicaciones web, plataformas educativas y herramientas productivas construidas y en producción."
                />

                <m.div
                    className="portfolio-grid"
                    variants={stagger}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.1 }}
                >
                    {projects.map((project) => (
                        <m.a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            key={project.title}
                            className={`project-card ${project.featured ? 'is-featured' : ''}`}
                            variants={fadeUp}
                        >
                            <div className="project-frame">
                                <div className="browser-bar" aria-hidden="true">
                                    <div className="browser-dots">
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                    </div>
                                    <span className="browser-url">{project.domain}</span>
                                </div>
                                <div className="project-image-container">
                                    <img
                                        src={project.image}
                                        alt={`Captura de ${project.title}`}
                                        className="project-image"
                                        loading="lazy"
                                        decoding="async"
                                    />
                                    <div className="project-overlay" aria-hidden="true">
                                        <span>
                                            Abrir proyecto
                                            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                                <line x1="7" y1="17" x2="17" y2="7" />
                                                <polyline points="7 7 17 7 17 17" />
                                            </svg>
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="project-info">
                                <div className="project-meta">
                                    <span className="project-category">{project.category}</span>
                                    {project.featured && (
                                        <span className="project-featured-pill">Proyecto destacado</span>
                                    )}
                                </div>
                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-description">{project.description}</p>

                                <div className="project-footer">
                                    <div className="project-tags">
                                        {project.tags.map((tag) => (
                                            <span key={tag} className="project-tag">{tag}</span>
                                        ))}
                                    </div>
                                    <span className="project-cta">
                                        Visitar
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                            <line x1="7" y1="17" x2="17" y2="7" />
                                            <polyline points="7 7 17 7 17 17" />
                                        </svg>
                                    </span>
                                </div>
                            </div>
                        </m.a>
                    ))}
                </m.div>
            </div>
        </section>
    );
};

export default Portfolio;
