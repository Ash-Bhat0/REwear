import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, MonitorPlay, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { NAV_LINKS } from '../../data/site';
import Logo from './Logo';

const SiteNav = ({ onPresent }) => {
  const { count, setOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  // The menu is tied to the page it was opened on, so navigating closes it.
  const [menuPath, setMenuPath] = useState(null);
  const menuOpen = menuPath === location.pathname;
  const setMenuOpen = (next) => {
    const open = typeof next === 'function' ? next(menuOpen) : next;
    setMenuPath(open ? location.pathname : null);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const linkCls = ({ isActive }) =>
    `relative px-2.5 py-2 text-[0.95rem] font-medium transition-colors ${
      isActive ? 'text-wine' : 'text-ink-soft hover:text-ink'
    }`;

  return (
    <header
      className={`sticky top-0 z-[100] transition-colors duration-300 ${
        scrolled || menuOpen ? 'bg-cream/92 backdrop-blur-md border-b border-line' : 'bg-cream border-b border-transparent'
      }`}
    >
      <div className="rw-container flex h-[var(--nav-h)] items-center justify-between gap-4">
        <Logo />

        <nav className="hidden min-[1180px]:flex items-center gap-0.5" aria-label="Main">
          {NAV_LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkCls}>
              {({ isActive }) => (
                <>
                  {l.label}
                  {isActive && (
                    <motion.span layoutId="nav-underline" className="absolute left-2.5 right-2.5 -bottom-0.5 h-[2px] rounded-full bg-wine" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onPresent}
            className="hidden md:inline-flex rw-btn rw-btn-sm border-line! text-ink-soft hover:text-ink hover:border-ink!"
            title="Presentation mode: step through sections with arrow keys"
          >
            <MonitorPlay size={16} /> Present
          </button>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="relative grid h-11 w-11 place-items-center rounded-full hover:bg-blush transition-colors"
            aria-label={`Open bag (${count} item${count === 1 ? '' : 's'})`}
          >
            <ShoppingBag size={20} />
            {count > 0 && (
              <span className="absolute right-1 top-1 grid h-5 min-w-5 place-items-center rounded-full bg-wine px-1 text-[0.7rem] font-bold text-white">
                {count}
              </span>
            )}
          </button>
          <NavLink to="/contact" className="hidden sm:inline-flex rw-btn rw-btn-primary rw-btn-sm">
            Contact
          </NavLink>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="min-[1180px]:hidden grid h-11 w-11 place-items-center rounded-full hover:bg-blush"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="min-[1180px]:hidden overflow-hidden border-t border-line"
            aria-label="Mobile"
          >
            <div className="rw-container py-4 flex flex-col">
              {NAV_LINKS.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  className={({ isActive }) =>
                    `py-3 font-display text-2xl border-b border-line/70 ${isActive ? 'text-wine' : 'text-ink'}`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <div className="mt-5 flex flex-col sm:flex-row gap-3">
                <NavLink to="/contact" className="rw-btn rw-btn-primary">Start the Conversation</NavLink>
                <button type="button" onClick={() => { setMenuOpen(false); onPresent(); }} className="rw-btn rw-btn-outline hidden md:inline-flex">
                  <MonitorPlay size={16} /> Presentation mode
                </button>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default SiteNav;
