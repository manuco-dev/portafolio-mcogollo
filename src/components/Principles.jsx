import { m } from 'motion/react';
import { fadeUp, stagger } from '../motion';
import SectionHeader from './SectionHeader';
import './Principles.css';

const principles = [
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>
        ),
        title: "Rendimiento primero",
        description: "Medimos, optimizamos y automatizamos: menos TTFB, cargas veloces y mejor experiencia.",
        color: "blue"
    },
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
        ),
        title: "Robustez operativa",
        description: "Buenas prácticas, seguridad y continuidad pensadas para entornos reales de producción.",
        color: "green"
    },
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18" /><path d="M9 21V9" /></svg>
        ),
        title: "Diseño claro",
        description: "Interfaces limpias, jerarquía visual cuidada y accesibilidad en cualquier pantalla.",
        color: "blue"
    },
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" /></svg>
        ),
        title: "Mantenibilidad",
        description: "Arquitectura modular, código legible y documentación que facilita escalar sin fricción.",
        color: "green"
    }
];

const Principles = () => {
    return (
        <section className="section principles-section">
            <div className="container">
                <SectionHeader
                    eyebrow="CÓMO TRABAJO"
                    title="Principios de ingeniería"
                    description="Estándares técnicos y operativos presentes en cada proyecto y servicio."
                />

                <m.div
                    className="principles-grid"
                    variants={stagger}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                >
                    {principles.map((item, index) => (
                        <m.article
                            key={item.title}
                            className="principle-card"
                            variants={fadeUp}
                        >
                            <div className="principle-top">
                                <div className={`principle-icon ${item.color}`}>
                                    {item.icon}
                                </div>
                                <span className="principle-index">0{index + 1}</span>
                            </div>
                            <h3>{item.title}</h3>
                            <p>{item.description}</p>
                        </m.article>
                    ))}
                </m.div>
            </div>
        </section>
    );
};

export default Principles;
