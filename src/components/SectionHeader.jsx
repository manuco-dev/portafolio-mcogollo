import { m } from 'motion/react';
import { fadeUp } from '../motion';

const SectionHeader = ({ eyebrow, title, description, align = 'left' }) => {
    return (
        <m.div
            className={`section-header-block ${align === 'center' ? 'align-center' : ''}`}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
        >
            {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
            <h2 className="section-heading">{title}</h2>
            {description && <p className="section-lead">{description}</p>}
        </m.div>
    );
};

export default SectionHeader;
