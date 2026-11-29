import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { inr, rentalBreakdown } from '../../lib/rewear';
import { DemoTag } from './ui';

export const CartLine = ({ line, onRemove }) => {
  const r = line.kind === 'rent' ? rentalBreakdown(line.retailValue) : null;
  return (
    <li className="flex gap-4 py-4">
      <img src={line.image} alt="" className="h-24 w-20 shrink-0 rounded-xl object-cover bg-blush" />
      <div className="flex-1 min-w-0">
        <div className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-muted">
          {line.kind === 'rent' ? 'Rental' : line.kind === 'upcycled' ? 'Upcycled' : 'Pre-loved'}
          {line.brand ? ` · ${line.brand}` : ''}
        </div>
        <p className="font-semibold leading-snug text-ink truncate">{line.name}</p>
        {r ? (
          <div className="mt-1 text-sm text-ink-soft">
            <div>Collateral <span className="font-semibold text-ink">{inr(r.collateral)}</span></div>
            <div className="text-xs text-muted">{inr(r.refund)} refunded on return · fee {inr(r.fee)}</div>
            {line.eventDate && <div className="text-xs text-muted">For {new Date(line.eventDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</div>}
          </div>
        ) : (
          <p className="mt-1 font-semibold text-ink">{inr(line.price)}</p>
        )}
      </div>
      {onRemove && (
        <button type="button" onClick={() => onRemove(line.id)} className="self-start p-2 rounded-full text-muted hover:text-fail hover:bg-fail-soft" aria-label={`Remove ${line.name}`}>
          <Trash2 size={17} />
        </button>
      )}
    </li>
  );
};

export const CartTotals = ({ totals }) => (
  <dl className="space-y-2 text-[0.95rem]">
    {totals.purchases > 0 && (
      <div className="flex justify-between"><dt className="text-ink-soft">Purchases</dt><dd className="font-semibold tabular-nums">{inr(totals.purchases)}</dd></div>
    )}
    {totals.collateral > 0 && (
      <>
        <div className="flex justify-between"><dt className="text-ink-soft">Rental collateral</dt><dd className="font-semibold tabular-nums">{inr(totals.collateral)}</dd></div>
        <div className="flex justify-between text-sm text-ok"><dt>Refundable on safe return</dt><dd className="tabular-nums">{inr(totals.refundable)}</dd></div>
      </>
    )}
    <div className="flex justify-between text-sm text-ink-soft"><dt>Delivery</dt><dd>Included</dd></div>
    <hr className="rw-divider my-1" />
    <div className="flex justify-between text-lg"><dt className="font-semibold">Due today</dt><dd className="font-bold tabular-nums">{inr(totals.dueToday)}</dd></div>
  </dl>
);

const CartDrawer = () => {
  const { lines, remove, totals, open, setOpen } = useCart();

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, setOpen]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[250]">
          <motion.div className="absolute inset-0 bg-ink/45 backdrop-blur-[2px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
          <motion.aside
            role="dialog" aria-modal="true" aria-label="Your bag"
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-paper shadow-2xl"
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-5">
              <div className="flex items-center gap-3">
                <h2 className="font-display text-2xl">Your bag</h2>
                <DemoTag />
              </div>
              <button type="button" onClick={() => setOpen(false)} className="grid h-10 w-10 place-items-center rounded-full hover:bg-blush" aria-label="Close bag">
                <X size={20} />
              </button>
            </div>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
                <div className="grid h-16 w-16 place-items-center rounded-full bg-blush text-wine"><ShoppingBag size={26} /></div>
                <p className="font-display text-2xl">Your bag is empty</p>
                <p className="text-ink-soft">Browse AI-verified pre-loved fashion or rent something for your next occasion.</p>
                <div className="flex gap-3">
                  <Link to="/buy" onClick={() => setOpen(false)} className="rw-btn rw-btn-primary">Explore Buy</Link>
                  <Link to="/rent" onClick={() => setOpen(false)} className="rw-btn rw-btn-outline">Explore Rent</Link>
                </div>
              </div>
            ) : (
              <>
                <ul className="flex-1 overflow-y-auto divide-y divide-line px-6">
                  {lines.map((l) => <CartLine key={l.id} line={l} onRemove={remove} />)}
                </ul>
                <div className="border-t border-line px-6 py-5 space-y-4 bg-cream/60">
                  <CartTotals totals={totals} />
                  <Link to="/checkout" onClick={() => setOpen(false)} className="rw-btn rw-btn-primary rw-btn-lg w-full">
                    Checkout
                  </Link>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
