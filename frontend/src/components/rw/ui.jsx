import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { AnimatePresence, animate, motion, useInView } from 'framer-motion';
import { X, FlaskConical } from 'lucide-react';

// ─── Button ──────────────────────────────────────────────────────────────────
export const Button = ({ to, href, variant = 'primary', size, className = '', children, ...rest }) => {
  const cls = `rw-btn rw-btn-${variant} ${size ? `rw-btn-${size}` : ''} ${className}`;
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>;
  if (href) return <a href={href} className={cls} {...rest}>{children}</a>;
  return <button type="button" className={cls} {...rest}>{children}</button>;
};

// ─── Layout primitives ───────────────────────────────────────────────────────
export const Section = ({ id, className = '', slide = true, children, ...rest }) => (
  <section id={id} data-slide={slide ? '' : undefined} className={`rw-section ${className}`} {...rest}>
    <div className="rw-container">{children}</div>
  </section>
);

export const SectionHeader = ({ eyebrow, title, intro, align = 'left', light = false, action, className = '' }) => (
  <div className={`mb-10 md:mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${className}`}>
    <Reveal className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      {eyebrow && (
        <span className={`rw-eyebrow mb-4 ${light ? '!text-rose' : ''} ${align === 'center' ? 'justify-center' : ''}`}>{eyebrow}</span>
      )}
      <h2 className={`rw-h2 ${light ? 'text-white' : ''}`}>{title}</h2>
      {intro && <p className={`rw-lead mt-5 ${light ? '!text-white/75' : ''}`}>{intro}</p>}
    </Reveal>
    {action && <div className="shrink-0">{action}</div>}
  </div>
);

export const Reveal = ({ children, delay = 0, y = 24, className = '', as = 'div' }) => {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </M>
  );
};

// ─── Tags ────────────────────────────────────────────────────────────────────
export const DemoTag = ({ children = 'Demo', className = '' }) => (
  <span className={`rw-demo-tag ${className}`} title="Simulated for the ReWear presentation demo">
    <FlaskConical size={11} strokeWidth={2.5} /> {children}
  </span>
);

// Marks content that still needs confirmation from the team. Search the code for "Placeholder".
export const Placeholder = ({ children = 'TBC', title }) => (
  <span className="rw-placeholder" title={title || 'Placeholder — to be confirmed'}>{children}</span>
);

// ─── Count up ────────────────────────────────────────────────────────────────
export const CountUp = ({ to, duration = 1.4, format = (v) => Math.round(v), className = '' }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);
  const current = useRef(0);
  useEffect(() => {
    if (!inView) return;
    // Animate from wherever we are, so live inputs (sliders) don't restart from zero
    const controls = animate(current.current, to, {
      duration: current.current === 0 ? duration : 0.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => { current.current = v; setVal(v); },
    });
    return () => controls.stop();
  }, [inView, to, duration]);
  return <span ref={ref} className={className}>{format(val)}</span>;
};

// ─── Modal ───────────────────────────────────────────────────────────────────
export const Modal = ({ open, onClose, children, label, wide = false }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="rw fixed inset-0 z-[300] !min-h-0 !bg-transparent flex items-end sm:items-center justify-center sm:p-6"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-ink/55 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            role="dialog" aria-modal="true" aria-label={label}
            className={`relative w-full ${wide ? 'sm:max-w-5xl' : 'sm:max-w-2xl'} max-h-[92vh] overflow-y-auto bg-paper rounded-t-3xl sm:rounded-3xl shadow-2xl`}
            initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 30, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-paper/90 border border-line hover:bg-white"
            >
              <X size={18} />
            </button>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

// ─── Small helpers ───────────────────────────────────────────────────────────
export const Stars = ({ rating }) => (
  <span className="inline-flex items-center gap-1 text-sm font-semibold">
    <span className="text-gold">★</span>{rating.toFixed(1)}
  </span>
);

export const Initials = ({ name, className = '' }) => (
  <span className={`grid place-items-center rounded-full bg-blush text-wine font-semibold ${className}`}>
    {name.replace(/[^A-Za-z ]/g, '').split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('')}
  </span>
);
