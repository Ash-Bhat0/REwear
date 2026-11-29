import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Lock, RotateCcw, Warehouse } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { CartLine, CartTotals } from '../../components/rw/CartDrawer';
import { Button, DemoTag } from '../../components/rw/ui';
import { inr } from '../../lib/rewear';

const CITIES = ['Bengaluru', 'Mumbai', 'Chennai', 'Delhi NCR', 'Hyderabad', 'Mysore', 'Pune', 'Kolkata'];

const CheckoutPage = () => {
  const { lines, totals, remove, clear } = useCart();
  const [form, setForm] = useState({ name: '', phone: '', address: '', city: 'Bengaluru', pin: '' });
  const [errors, setErrors] = useState({});
  const [order, setOrder] = useState(null);
  const set = (k, v) => { setForm((f) => ({ ...f, [k]: v })); setErrors((e) => ({ ...e, [k]: undefined })); };

  const place = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = 'Required';
    if (!/^\d{10}$/.test(form.phone.replace(/\D/g, ''))) next.phone = 'Enter a 10-digit number';
    if (!form.address.trim()) next.address = 'Required';
    if (!/^\d{6}$/.test(form.pin)) next.pin = 'Enter a 6-digit PIN code';
    setErrors(next);
    if (Object.keys(next).length) return;
    setOrder({
      id: `RW-${Date.now().toString().slice(-6)}`,
      lines,
      totals,
      city: form.city,
      hasRentals: lines.some((l) => l.kind === 'rent'),
    });
    clear();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (order) {
    return (
      <section className="rw-section">
        <div className="rw-container max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rw-card bg-white! p-8 sm:p-12 text-center">
            <CheckCircle2 size={60} className="mx-auto text-ok" />
            <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-muted">Order {order.id}</p>
            <h1 className="mt-2 font-display text-4xl sm:text-5xl">Demo order placed</h1>
            <p className="mt-4 text-ink-soft">Nothing was charged — this is a simulated checkout for the ReWear presentation.</p>
            <div className="mt-3"><DemoTag>No real payment</DemoTag></div>

            <div className="mt-8 text-left space-y-3">
              <div className="flex gap-3 rounded-2xl bg-cream p-4">
                <Warehouse className="shrink-0 text-wine" size={20} />
                <p className="text-sm text-ink-soft">Your {order.lines.length === 1 ? 'item goes' : `${order.lines.length} items go`} through the ReWear {order.city} warehouse for a condition check, cleaning, pressing and packaging before dispatch.</p>
              </div>
              <div className="flex gap-3 rounded-2xl bg-cream p-4">
                <RotateCcw className="shrink-0 text-wine" size={20} />
                <p className="text-sm text-ink-soft">7-day returns apply if anything doesn’t match its AI-verified description.</p>
              </div>
              {order.hasRentals && (
                <div className="flex gap-3 rounded-2xl bg-blush p-4">
                  <Lock className="shrink-0 text-wine" size={20} />
                  <p className="text-sm text-ink-soft">Rental collateral of {inr(order.totals.collateral)} is held. {inr(order.totals.refundable)} is refunded when your rentals are returned safely.</p>
                </div>
              )}
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button to="/buy">Keep shopping</Button>
              <Button to="/" variant="outline">Back to home</Button>
            </div>
          </motion.div>
        </div>
      </section>
    );
  }

  if (!lines.length) {
    return (
      <section className="rw-section">
        <div className="rw-container max-w-xl text-center">
          <h1 className="rw-h2">Your bag is empty</h1>
          <p className="rw-lead mt-4">Add something from Buy, Rent or Upcycling to try the demo checkout.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button to="/buy">Explore Buy</Button>
            <Button to="/rent" variant="outline">Explore Rent</Button>
          </div>
        </div>
      </section>
    );
  }

  const field = (key, label, props = {}) => (
    <label className="block">
      <span className="rw-label">{label}</span>
      <input className="rw-input" value={form[key]} onChange={(e) => set(key, e.target.value)} aria-invalid={Boolean(errors[key])} {...props} />
      {errors[key] && <span className="mt-1 block text-sm text-fail">{errors[key]}</span>}
    </label>
  );

  return (
    <section className="rw-section pt-12!">
      <div className="rw-container">
        <div className="flex flex-wrap items-center gap-3 mb-8">
          <h1 className="rw-h2">Checkout</h1>
          <DemoTag>Demo checkout</DemoTag>
        </div>
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-8 items-start">
          <form onSubmit={place} noValidate className="rw-card bg-white! p-6 sm:p-8 space-y-5">
            <h2 className="rw-h3">Delivery details</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {field('name', 'Full name', { autoComplete: 'name' })}
              {field('phone', 'Phone', { inputMode: 'tel', autoComplete: 'tel' })}
            </div>
            {field('address', 'Address', { autoComplete: 'street-address' })}
            <div className="grid sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="rw-label">City</span>
                <select className="rw-input" value={form.city} onChange={(e) => set('city', e.target.value)}>
                  {CITIES.map((c) => <option key={c}>{c}</option>)}
                </select>
              </label>
              {field('pin', 'PIN code', { inputMode: 'numeric', maxLength: 6 })}
            </div>
            <div className="rounded-2xl border border-dashed border-line p-4 text-sm text-ink-soft flex gap-3">
              <Lock size={18} className="shrink-0 text-wine" />
              Payment is simulated. No card details are collected and no money is charged.
            </div>
            <button type="submit" className="rw-btn rw-btn-primary rw-btn-lg w-full">Place demo order · {inr(totals.dueToday)}</button>
          </form>

          <aside className="rw-card p-6 sm:p-8 lg:sticky lg:top-28">
            <h2 className="rw-h3">Order summary</h2>
            <ul className="divide-y divide-line mt-2">{lines.map((l) => <CartLine key={l.id} line={l} onRemove={remove} />)}</ul>
            <div className="mt-4 border-t border-line pt-4"><CartTotals totals={totals} /></div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default CheckoutPage;
