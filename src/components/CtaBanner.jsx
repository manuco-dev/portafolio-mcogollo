import { Link } from 'react-router-dom';
import { m } from 'motion/react';
import { fadeUp } from '../motion';
import { site } from '../siteConfig';
import './CtaBanner.css';

const CtaBanner = () => {
    const whatsappUrl = `https://wa.me/${site.phone.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`;

    return (
        <section className="cta-section">
            <div className="container">
                <m.div
                    className="cta-card"
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.3 }}
                >
                    <div className="cta-glow" aria-hidden="true"></div>
                    <div className="cta-content">
                        <span className="section-eyebrow">¿TRABAJAMOS JUNTOS?</span>
                        <h2 className="cta-title">
                            ¿Tienes un proyecto web o necesitas soporte IT especializado?
                        </h2>
                        <p className="cta-text">
                            Cuéntame qué necesitas construir, automatizar o estabilizar. Te respondo con una propuesta clara y tiempos realistas.
                        </p>
                    </div>
                    <div className="cta-actions">
                        <Link to="/contact" className="btn btn-primary">
                            <span>Solicitar cotización</span>
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <line x1="5" y1="12" x2="19" y2="12" />
                                <polyline points="12 5 19 12 12 19" />
                            </svg>
                        </Link>
                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-secondary"
                        >
                            Escribir por WhatsApp
                        </a>
                    </div>
                </m.div>
            </div>
        </section>
    );
};

export default CtaBanner;
