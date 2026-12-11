import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const ThemeIcon = () => (
    <span className="theme-icon" aria-hidden="true">
        <svg
            className="theme-icon-moon"
            xmlns="http://www.w3.org/2000/svg"
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
        <svg
            className="theme-icon-sun"
            xmlns="http://www.w3.org/2000/svg"
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <circle cx="12" cy="12" r="5" />
            <line x1="12" y1="1" x2="12" y2="3" />
            <line x1="12" y1="21" x2="12" y2="23" />
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
            <line x1="1" y1="12" x2="3" y2="12" />
            <line x1="21" y1="12" x2="23" y2="12" />
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
        </svg>
    </span>
);

const SECTIONS = ['about', 'services', 'portfolio'];

const Navbar = () => {
    const location = useLocation();
    const [scrolled, setScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('');
    const [theme, setTheme] = useState(() => {
        if (typeof window !== 'undefined' && window.localStorage) {
            return localStorage.getItem('theme') || 'light';
        }
        return 'light';
    });

    // Sincronizar tema con el DOM y localStorage
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        try {
            localStorage.setItem('theme', theme);
        } catch {
            // Ignora si el almacenamiento está restringido
        }
    }, [theme]);

    // Estado de scroll y sección activa en Home
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 24);

            if (location.pathname !== '/') {
                setActiveSection('');
                return;
            }

            const scrollPos = window.scrollY + 180;
            let current = '';
            for (const id of SECTIONS) {
                const el = document.getElementById(id);
                if (el && el.offsetTop <= scrollPos) {
                    current = id;
                }
            }
            setActiveSection(current);
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [location.pathname]);

    // Cerrar menú con Escape y bloquear scroll en móvil cuando está abierto
    useEffect(() => {
        if (!isMenuOpen) return;
        const onKeyDown = (e) => {
            if (e.key === 'Escape') setIsMenuOpen(false);
        };
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', onKeyDown);
        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('keydown', onKeyDown);
        };
    }, [isMenuOpen]);

    const toggleTheme = () => {
        setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
    };

    const toggleMenu = () => setIsMenuOpen((prev) => !prev);
    const closeMenu = () => setIsMenuOpen(false);

    const isContactPage = location.pathname === '/contact';

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''} ${isMenuOpen ? 'menu-open' : ''}`}>
            <div className="container navbar-container">
                <Link to="/" className="logo" onClick={closeMenu}>
                    Manuel<span>.</span>
                </Link>

                <div className="nav-controls">
                    <button
                        onClick={toggleTheme}
                        className="theme-toggle mobile-only"
                        aria-label="Cambiar tema claro u oscuro"
                    >
                        <ThemeIcon />
                    </button>

                    <button
                        className={`menu-btn ${isMenuOpen ? 'open' : ''}`}
                        onClick={toggleMenu}
                        aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
                        aria-expanded={isMenuOpen}
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </div>

                {isMenuOpen && (
                    <div
                        className="nav-backdrop"
                        onClick={closeMenu}
                        aria-hidden="true"
                    />
                )}

                <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
                    <li>
                        <a
                            href="/#about"
                            className={`nav-link ${activeSection === 'about' ? 'is-active' : ''}`}
                            onClick={closeMenu}
                        >
                            Sobre mí
                        </a>
                    </li>
                    <li>
                        <a
                            href="/#services"
                            className={`nav-link ${activeSection === 'services' ? 'is-active' : ''}`}
                            onClick={closeMenu}
                        >
                            Servicios
                        </a>
                    </li>
                    <li>
                        <a
                            href="/#portfolio"
                            className={`nav-link ${activeSection === 'portfolio' ? 'is-active' : ''}`}
                            onClick={closeMenu}
                        >
                            Portafolio
                        </a>
                    </li>
                    <li>
                        <Link
                            to="/contact"
                            className={`cta-button ${isContactPage ? 'is-active' : ''}`}
                            onClick={closeMenu}
                        >
                            Contacto
                        </Link>
                    </li>
                    <li className="desktop-only">
                        <button
                            onClick={toggleTheme}
                            className="theme-toggle"
                            aria-label="Cambiar tema claro u oscuro"
                        >
                            <ThemeIcon />
                        </button>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
