import { m } from 'motion/react';
import { fadeUp, stagger } from '../motion';
import SectionHeader from './SectionHeader';
import './Services.css';

const services = [
    {
        title: "Desarrollo de Software",
        featured: true,
        summary: "Aplicaciones rápidas, escalables y pensadas para convertir visitas en resultados.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
            </svg>
        ),
        items: [
            "Aplicaciones web a medida y paneles administrativos.",
            "Landing pages de alta conversión y sitios corporativos.",
            "Tiendas virtuales, catálogos y flujos de compra."
        ],
        tags: ["React", "Node.js", "Web Apps"]
    },
    {
        title: "Inteligencia Artificial y Automatización",
        featured: true,
        summary: "Flujos inteligentes y agentes de IA para reducir tareas repetitivas y acelerar procesos.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <rect x="4" y="4" width="16" height="16" rx="2" />
                <rect x="9" y="9" width="6" height="6" />
                <line x1="9" y1="1" x2="9" y2="4" />
                <line x1="15" y1="1" x2="15" y2="4" />
                <line x1="9" y1="20" x2="9" y2="23" />
                <line x1="15" y1="20" x2="15" y2="23" />
                <line x1="20" y1="9" x2="23" y2="9" />
                <line x1="20" y1="14" x2="23" y2="14" />
                <line x1="1" y1="9" x2="4" y2="9" />
                <line x1="1" y1="14" x2="4" y2="14" />
            </svg>
        ),
        items: [
            "Integración de asistentes y agentes de IA a la medida.",
            "Automatización de procesos operativos y respuestas.",
            "Optimización de flujos internos con herramientas modernas."
        ],
        tags: ["Agentes IA", "Automatización", "APIs"]
    },
    {
        title: "Soporte Técnico y Recuperación",
        summary: "Mantenimiento preventivo, diagnóstico avanzado y continuidad para tu operación diaria.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
            </svg>
        ),
        items: [
            "Diagnóstico, reparación y mantenimiento de equipos e impresoras.",
            "Recuperación de datos e información crítica.",
            "Soporte técnico Nivel 2 remoto y presencial."
        ],
        tags: ["Nivel 2", "ITIL", "Recuperación"]
    },
    {
        title: "Redes e Infraestructura TI",
        summary: "Conectividad estable, segura y bien estructurada para oficinas y entidades.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
        ),
        items: [
            "Instalación y configuración de redes cableadas y Wi-Fi.",
            "Puesta a punto de equipos de red y servidores.",
            "Buenas prácticas de seguridad y conectividad continua."
        ],
        tags: ["Redes", "Servidores", "Seguridad"]
    },
    {
        title: "Software y Licenciamiento",
        summary: "Entornos listos para trabajar con software original y configuraciones limpias.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                <line x1="8" y1="21" x2="16" y2="21" />
                <line x1="12" y1="17" x2="12" y2="21" />
            </svg>
        ),
        items: [
            "Instalación y optimización de Windows y suite de Office.",
            "Asesoría en licenciamiento de software original.",
            "Puesta en marcha de herramientas productivas corporativas."
        ],
        tags: ["Windows", "Office 365", "Licencias"]
    },
    {
        title: "Marketing Digital y Redes",
        summary: "Visibilidad digital alineada con tu marca para atraer clientes potenciales.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                <polyline points="17 6 23 6 23 12" />
            </svg>
        ),
        items: [
            "Optimización de perfiles en Instagram, Facebook, LinkedIn y YouTube.",
            "Estrategias digitales enfocadas en presencia y conversión.",
            "Creación de contenido y campañas en Meta / Facebook Ads."
        ],
        tags: ["Meta Ads", "Estrategia", "Contenido"]
    }
];

const Services = () => {
    return (
        <section id="services" className="section services-section">
            <div className="container">
                <SectionHeader
                    eyebrow="SERVICIOS"
                    title="Servicios Especializados"
                    description="Soluciones integrales que combinan desarrollo moderno, automatización con IA y soporte técnico confiable."
                />

                <m.div
                    className="services-grid"
                    variants={stagger}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.12 }}
                >
                    {services.map((service) => (
                        <m.article
                            key={service.title}
                            className={`service-card ${service.featured ? 'is-featured' : ''}`}
                            variants={fadeUp}
                        >
                            <div className="service-card-top">
                                <div className="service-icon" aria-hidden="true">
                                    {service.icon}
                                </div>
                                {service.featured && (
                                    <span className="service-badge">Destacado</span>
                                )}
                            </div>

                            <h3 className="service-title">{service.title}</h3>
                            <p className="service-summary">{service.summary}</p>

                            <ul className="service-list">
                                {service.items.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>

                            <div className="service-tags">
                                {service.tags.map((tag) => (
                                    <span key={tag} className="service-tag">{tag}</span>
                                ))}
                            </div>
                        </m.article>
                    ))}
                </m.div>
            </div>
        </section>
    );
};

export default Services;
