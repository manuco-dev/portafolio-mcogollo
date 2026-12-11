import { m } from 'motion/react';
import { site } from '../siteConfig';
import './WhatsAppWidget.css';

const WhatsAppWidget = () => {
    const whatsappUrl = `https://wa.me/${site.phone.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`;

    return (
        <m.div
            className="whatsapp-widget"
            initial={{ opacity: 0, scale: 0.85, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
                duration: 0.45,
                ease: [0.22, 1, 0.36, 1],
                delay: 1.2
            }}
        >
            <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="whatsapp-link"
                aria-label="Escribir a Manuel por WhatsApp"
            >
                <div className="avatar-container">
                    <img
                        src="/whatsapp-avatar.webp"
                        alt={site.name}
                        className="avatar-img"
                        width="58"
                        height="58"
                    />
                    <span className="online-badge" aria-hidden="true"></span>
                    <div className="tooltip" aria-hidden="true">
                        ¡Hola! ¿En qué puedo ayudarte?
                    </div>
                </div>
            </a>
        </m.div>
    );
};

export default WhatsAppWidget;
