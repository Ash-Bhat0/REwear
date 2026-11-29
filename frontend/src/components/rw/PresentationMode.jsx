import { useCallback, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ChevronUp, X } from 'lucide-react';

// Turns every [data-slide] section on the current page into a full-height "slide"
// and lets the presenter step through them with the keyboard or a clicker.
const NEXT_KEYS = ['ArrowDown', 'ArrowRight', 'PageDown', ' '];
const PREV_KEYS = ['ArrowUp', 'ArrowLeft', 'PageUp'];

const navOffset = () =>
  parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h'), 10) || 76;

const getSlides = () => Array.from(document.querySelectorAll('[data-slide]'));

const currentIndex = (slides) => {
  const limit = navOffset() + 48;
  let idx = 0;
  slides.forEach((s, i) => { if (s.getBoundingClientRect().top <= limit) idx = i; });
  return idx;
};

const PresentationMode = ({ active, onExit }) => {
  const location = useLocation();
  const [pos, setPos] = useState({ index: 0, total: 0 });

  const refresh = useCallback(() => {
    const slides = getSlides();
    setPos({ index: currentIndex(slides), total: slides.length });
  }, []);

  const go = useCallback((delta) => {
    const slides = getSlides();
    if (!slides.length) return;
    const target = Math.min(slides.length - 1, Math.max(0, currentIndex(slides) + delta));
    slides[target].scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  useEffect(() => {
    if (!active) return;
    const root = document.documentElement;
    root.classList.add('rw-present');
    try { if (!document.fullscreenElement) root.requestFullscreen?.().catch(() => {}); } catch { /* not allowed */ }
    return () => {
      root.classList.remove('rw-present');
      try { if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {}); } catch { /* ignore */ }
    };
  }, [active]);

  useEffect(() => {
    if (!active) return;
    const onKey = (e) => {
      const tag = e.target?.tagName;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag) || e.target?.isContentEditable) return;
      if (NEXT_KEYS.includes(e.key)) { e.preventDefault(); go(1); }
      else if (PREV_KEYS.includes(e.key)) { e.preventDefault(); go(-1); }
      else if (e.key === 'Home') { e.preventDefault(); getSlides()[0]?.scrollIntoView({ behavior: 'smooth' }); }
      else if (e.key === 'End') { e.preventDefault(); getSlides().at(-1)?.scrollIntoView({ behavior: 'smooth' }); }
      else if (e.key === 'Escape') onExit();
    };
    const onFs = () => { if (!document.fullscreenElement) onExit(); };
    window.addEventListener('keydown', onKey);
    window.addEventListener('scroll', refresh, { passive: true });
    document.addEventListener('fullscreenchange', onFs);
    const t = setTimeout(refresh, 300);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('scroll', refresh);
      document.removeEventListener('fullscreenchange', onFs);
      clearTimeout(t);
    };
  }, [active, go, onExit, refresh, location.pathname]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="fixed bottom-5 left-1/2 z-[400] -translate-x-1/2 flex items-center gap-1 rounded-full bg-ink/90 px-2 py-1.5 text-cream shadow-xl backdrop-blur"
          initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 30, opacity: 0 }}
        >
          <button type="button" onClick={() => go(-1)} className="grid h-9 w-9 place-items-center rounded-full hover:bg-white/10" aria-label="Previous section"><ChevronUp size={18} /></button>
          <span className="px-2 text-sm font-semibold tabular-nums">{pos.total ? `${pos.index + 1} / ${pos.total}` : '—'}</span>
          <button type="button" onClick={() => go(1)} className="grid h-9 w-9 place-items-center rounded-full hover:bg-white/10" aria-label="Next section"><ChevronDown size={18} /></button>
          <span className="hidden sm:inline px-2 text-xs text-cream/60">← → or space · Esc to exit</span>
          <button type="button" onClick={onExit} className="grid h-9 w-9 place-items-center rounded-full hover:bg-white/10" aria-label="Exit presentation mode"><X size={16} /></button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PresentationMode;
