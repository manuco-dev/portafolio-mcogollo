import { useState } from 'react';
import { site } from '../siteConfig';
import './Contact.css';

// En desarrollo, Vite hace proxy de /api al backend (ver vite.config.js).
// En producción, define VITE_API_URL si el API vive en otro dominio.
const API_BASE = import.meta.env.VITE_API_URL ?? '';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });
    const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
    const [feedback, setFeedback] = useState('');

    const handleChange = (e) => {
        if (status === 'success' || status === 'error') {
            setStatus('idle');
            setFeedback('');
        }
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('submitting');
        setFeedback('');

        try {
            const response = await fetch(`${API_BASE}/api/contact`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setStatus('success');
                setFeedback('Gracias por escribir. Revisaré tu mensaje y te responderé muy pronto.');
                setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
            } else {
                setStatus('error');
                setFeedback('Hubo un error al enviar el mensaje. Inténtalo de nuevo o escríbeme por WhatsApp.');
            }
        } catch (error) {
            console.error('Error:', error);
            setStatus('error');
            setFeedback('No se pudo conectar con el servidor. Puedes intentarlo nuevamente o escribirme directo por correo o WhatsApp.');
        }
    };

    return (
        <section id="contact" className="section contact-section">
            <div className="container contact-wrapper">
                {/* Left Column: Contact Info */}
                <div className="contact-info">
                    <div>
                        <span className="section-eyebrow">CONTACTO DIRECTO</span>
                        <h1 className="contact-heading">Hablemos de tu proyecto</h1>
                        <p className="card-subtitle">Si prefieres, escríbenos por correo, llamada o WhatsApp.</p>
                    </div>

                    <div className="info-item">
                        <div className="icon-box">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                        </div>
                        <div>
                            <span className="info-label">Tiempo de respuesta</span>
                            <p className="info-value">24–48h hábiles.</p>
                            <p className="info-detail">Incluye objetivo, fecha tentativa y presupuesto aproximado para responder más rápido.</p>
                        </div>
                    </div>

                    <div className="info-item">
                        <div className="icon-box">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                        </div>
                        <div>
                            <span className="info-label">Correo</span>
                            <a href={`mailto:${site.email}`} className="info-link">{site.email}</a>
                        </div>
                    </div>

                    <div className="info-item">
                        <div className="icon-box">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                        </div>
                        <div>
                            <span className="info-label">Teléfono</span>
                            <a href={`tel:${site.phone.tel}`} className="info-link">{site.phone.display}</a>
                        </div>
                    </div>

                    <div className="contact-tip-card">
                        <h4>Qué incluir en tu mensaje</h4>
                        <ul>
                            <li>Qué quieres construir o solucionar (y para qué)</li>
                            <li>Alcance: páginas, módulos o soporte requerido</li>
                            <li>Fecha objetivo y presupuesto aproximado</li>
                            <li>Referencias (links) o capturas si aplica</li>
                        </ul>
                    </div>
                </div>

                {/* Right Column: Submission Form */}
                <div className="contact-form-card">
                    <div className="form-header">
                        <div className="icon-box blue-bg">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
                        </div>
                        <div>
                            <h2>Envíame tu solicitud</h2>
                            <p>Mientras más contexto compartas, más precisa será la propuesta.</p>
                        </div>
                    </div>

                    <form className="contact-form" onSubmit={handleSubmit}>
                        <div className="form-grid">
                            <div className="form-group">
                                <label htmlFor="contact-name">Nombre</label>
                                <div className="input-wrapper">
                                    <svg className="input-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                                    <input
                                        id="contact-name"
                                        type="text"
                                        name="name"
                                        placeholder="Tu nombre o empresa"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="contact-email">Correo</label>
                                <div className="input-wrapper">
                                    <svg className="input-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                                    <input
                                        id="contact-email"
                                        type="email"
                                        name="email"
                                        placeholder="tu@correo.com"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="contact-phone">Teléfono (opcional)</label>
                                <div className="input-wrapper">
                                    <svg className="input-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                                    <input
                                        id="contact-phone"
                                        type="tel"
                                        name="phone"
                                        placeholder="+57 300 000 0000"
                                        value={formData.phone}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="contact-subject">Asunto</label>
                                <div className="input-wrapper">
                                    <svg className="input-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
                                    <input
                                        id="contact-subject"
                                        type="text"
                                        name="subject"
                                        placeholder="Web app, IA o soporte IT"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="form-group full-width">
                            <label htmlFor="contact-message">Mensaje</label>
                            <div className="input-wrapper align-top">
                                <svg className="input-icon mt-3" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
                                <textarea
                                    id="contact-message"
                                    rows="4"
                                    name="message"
                                    placeholder="Describe lo que necesitas. Incluye objetivo, fecha tentativa y presupuesto aproximado."
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                ></textarea>
                            </div>
                        </div>

                        {feedback && (
                            <div
                                className={`form-feedback ${status === 'success' ? 'is-success' : 'is-error'}`}
                                role={status === 'error' ? 'alert' : 'status'}
                                aria-live="polite"
                            >
                                <span className="form-feedback-icon" aria-hidden="true">
                                    {status === 'success' ? (
                                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                                    ) : (
                                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
                                    )}
                                </span>
                                <span>{feedback}</span>
                                <button
                                    type="button"
                                    className="form-feedback-close"
                                    onClick={() => {
                                        setStatus('idle');
                                        setFeedback('');
                                    }}
                                    aria-label="Cerrar aviso"
                                >
                                    ×
                                </button>
                            </div>
                        )}

                        <button type="submit" className="submit-btn full-width" disabled={status === 'submitting'}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></svg>
                            {status === 'submitting' ? 'Enviando...' : 'Enviar mensaje'}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
