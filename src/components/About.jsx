import { m } from 'motion/react';
import { fadeUp, stagger } from '../motion';
import SectionHeader from './SectionHeader';
import './About.css';

const stats = [
    { val: "5+", label: "Años de experiencia", detail: "Sector gobierno y privado" },
    { val: "20+", label: "Proyectos entregados", detail: "Web apps y soluciones TI" },
    { val: "Nivel 2", label: "Soporte IT & ITIL", detail: "Continuidad y seguridad" }
];

const skills = [
    "React & Vite",
    "Node.js & Express",
    "Agentes de IA",
    "Automatización",
    "Soporte Nivel 2",
    "Metodología ITIL",
    "Redes & Servidores",
    "Seguridad TI"
];

const About = () => {
    return (
        <section id="about" className="section about-section">
            <div className="container about-container">
                <SectionHeader
                    eyebrow="MI FILOSOFÍA"
                    title="Sobre mi enfoque"
                    description="Ingeniería práctica orientada a resolver problemas reales y mantener sistemas funcionando sin fricción."
                    align="center"
                />

                <div className="about-content">
                    <m.div
                        className="about-text"
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.25 }}
                    >
                        <h3>Experiencia integral en tecnología.</h3>
                        <p>
                            Combino la capacidad de construcción del <strong>Desarrollo de Software</strong> con la disciplina operativa del <strong>Soporte IT Nivel 2</strong>.
                        </p>
                        <p>
                            Mi trayectoria en el <strong>sector gobierno</strong> me ha permitido aplicar estándares rigurosos y metodologías como <strong>ITIL</strong> para garantizar la continuidad y eficiencia de los servicios tecnológicos. No solo resuelvo incidentes: optimizo ecosistemas completos.
                        </p>

                        <div className="about-stack">
                            <span className="about-stack-label">Stack y especialidades</span>
                            <ul className="stack-pills">
                                {skills.map((skill) => (
                                    <li key={skill} className="stack-pill">{skill}</li>
                                ))}
                            </ul>
                        </div>
                    </m.div>

                    <m.div
                        className="about-stats"
                        variants={stagger}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.25 }}
                    >
                        {stats.map((stat) => (
                            <m.div
                                key={stat.label}
                                className="stat-item"
                                variants={fadeUp}
                            >
                                <span className="stat-number">{stat.val}</span>
                                <span className="stat-label">{stat.label}</span>
                                <span className="stat-detail">{stat.detail}</span>
                            </m.div>
                        ))}
                    </m.div>
                </div>
            </div>
        </section>
    );
};

export default About;
