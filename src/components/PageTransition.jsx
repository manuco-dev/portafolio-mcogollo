import { m } from 'motion/react';
import { EASE } from '../motion';

// initial={false}: el primer pintado no arranca en opacity 0, asi el HTML
// prerenderizado se ve tal cual. La salida si anima al cambiar de ruta.
const PageTransition = ({ children }) => (
    <m.div
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.3, ease: EASE }}
    >
        {children}
    </m.div>
);

export default PageTransition;
