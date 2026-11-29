import { Suspense, useCallback, useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import SiteNav from './SiteNav';
import SiteFooter from './SiteFooter';
import CartDrawer from './CartDrawer';
import PresentationMode from './PresentationMode';

// Scroll to top on page change, or to the #hash target when there is one.
const ScrollManager = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => {
        document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
      return () => clearTimeout(t);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);
  return null;
};

const SiteLayout = () => {
  const [presenting, setPresenting] = useState(false);
  const exit = useCallback(() => setPresenting(false), []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="rw">
        <ScrollManager />
        <SiteNav onPresent={() => setPresenting((p) => !p)} />
        <main className="flex-1">
          {/* Local boundary keeps the nav and footer mounted while a page chunk loads */}
          <Suspense fallback={<div className="min-h-[70vh]" />}>
            <Outlet />
          </Suspense>
        </main>
        <SiteFooter />
        <CartDrawer />
        <PresentationMode active={presenting} onExit={exit} />
      </div>
    </MotionConfig>
  );
};

export default SiteLayout;
