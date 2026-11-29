import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Gem, MapPin, RotateCcw, ShieldCheck, ShoppingBag, Sparkles, Warehouse } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { AUTH_CHECKS } from '../../data/site';
import { PARTNERS } from '../../data/rentals';
import { getCreator } from '../../data/upcycling';
import { inr, rentalBreakdown } from '../../lib/rewear';
import PriceCompare from './PriceCompare';
import TrustScore from './TrustScore';
import { DemoTag, Initials, Modal, Placeholder, Stars } from './ui';

const Fact = ({ label, value }) => (
  <div className="rounded-2xl bg-cream px-4 py-3">
    <div className="text-xs font-semibold uppercase tracking-wider text-muted">{label}</div>
    <div className="mt-0.5 font-semibold text-ink">{value}</div>
  </div>
);

const ChecksList = ({ item }) => (
  <div className="rw-card p-6">
    <div className="flex items-center justify-between gap-3 mb-4">
      <span className="text-xs font-bold tracking-[0.16em] uppercase text-ink-soft">AI authentication report</span>
      <DemoTag />
    </div>
    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
      {[...AUTH_CHECKS, ...(item.limited?.checks ?? [])].map((c) => (
        <li key={c} className="flex items-center gap-2 text-sm text-ink">
          <span className="grid h-5 w-5 place-items-center rounded-full bg-ok text-white"><Check size={12} strokeWidth={3} /></span>
          {c}
        </li>
      ))}
    </ul>
  </div>
);

const ReturnsNote = () => (
  <div className="flex gap-3 rounded-2xl border border-line bg-paper p-4">
    <RotateCcw className="shrink-0 text-wine" size={20} />
    <p className="text-sm text-ink-soft">
      <strong className="text-ink">7-day returns.</strong> If the item doesn’t match its AI-verified description, return it within 7 days.
    </p>
  </div>
);

const RentDetails = ({ item, date, setDate }) => {
  const r = rentalBreakdown(item.retailValue);
  const partner = item.partner ? PARTNERS[item.partner] : null;
  return (
    <>
      <div className="rw-card p-6">
        <div className="flex items-center justify-between gap-3 mb-4">
          <span className="text-xs font-bold tracking-[0.16em] uppercase text-ink-soft">How this rental is priced</span>
          <DemoTag />
        </div>
        <dl className="space-y-2.5 text-sm">
          <div className="flex justify-between"><dt className="text-ink-soft">Retail value</dt><dd className="font-semibold tabular-nums">{inr(r.retailValue)}</dd></div>
          <div className="flex justify-between"><dt className="text-ink-soft">Refundable collateral (130%)</dt><dd className="font-semibold tabular-nums">{inr(r.collateral)}</dd></div>
          <div className="flex justify-between text-ok"><dt>Refunded on safe return</dt><dd className="font-semibold tabular-nums">− {inr(r.refund)}</dd></div>
          <hr className="rw-divider" />
          <div className="flex justify-between text-base"><dt className="font-semibold">Your rental fee (30%)</dt><dd className="font-bold tabular-nums">{inr(r.fee)}</dd></div>
        </dl>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <label className="block">
          <span className="rw-label">Occasion date</span>
          <input type="date" className="rw-input" value={date} onChange={(e) => setDate(e.target.value)} min={new Date().toISOString().slice(0, 10)} />
        </label>
        <div className="rounded-2xl bg-cream px-4 py-3">
          <div className="text-xs font-semibold uppercase tracking-wider text-muted">Listed by</div>
          <div className="mt-0.5 font-semibold text-ink">{partner ? partner.name : item.owner.name}</div>
          <div className="text-xs text-muted">{partner ? 'Example partner from the ReWear plan' : `ReWear member · ${item.owner.city}`}</div>
        </div>
      </div>
    </>
  );
};

const ProductModal = ({ item: selected, onClose }) => {
  const cart = useCart();
  const [date, setDate] = useState('');
  // Keep showing the last item while the modal animates out
  const [shown, setShown] = useState(selected);
  if (selected && selected !== shown) {
    setShown(selected);
    setDate('');
  }
  const item = selected ?? shown;
  const open = Boolean(selected);
  const creator = item?.kind === 'upcycled' ? getCreator(item.creatorId) : null;

  const handleAdd = () => {
    cart.add(item, item.kind === 'rent' && date ? { eventDate: date } : {});
  };

  return (
    <Modal open={open} onClose={onClose} label={item?.name} wide>
      {item && (
        <div className="grid md:grid-cols-[1fr_1.1fr]">
          <div className="relative bg-blush md:sticky md:top-0 md:h-[92vh] md:max-h-[880px]">
            <img src={item.image} alt={item.name} className="h-72 sm:h-96 md:h-full w-full object-cover" />
            {item.limited && (
              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-gold px-3 py-1.5 text-sm font-bold text-white">
                <Gem size={14} /> Limited Edition · {item.limited.edition}
              </span>
            )}
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            <div className="pr-10">
              {item.brand && <span className="text-xs font-bold tracking-[0.16em] uppercase text-muted">{item.brand}</span>}
              {creator && <span className="text-xs font-bold tracking-[0.16em] uppercase text-muted">Upcycled by {creator.name}</span>}
              <h2 className="mt-2 font-display text-3xl sm:text-4xl">{item.name}</h2>
              {item.description && <p className="mt-3 text-ink-soft">{item.description}</p>}
              {item.madeFrom && <p className="mt-3 text-ink-soft"><strong className="text-ink">Made from:</strong> {item.madeFrom}</p>}

              <div className="mt-5 flex items-baseline gap-3 flex-wrap">
                {item.kind === 'rent' ? (
                  <>
                    <span className="text-3xl font-bold">{inr(rentalBreakdown(item.retailValue).fee)}</span>
                    <span className="text-ink-soft">rental fee</span>
                  </>
                ) : (
                  <>
                    <span className="text-3xl font-bold">{inr(item.price)}</span>
                    {item.mrp && !item.limited && <span className="text-lg text-muted line-through">{inr(item.mrp)}</span>}
                  </>
                )}
              </div>
            </div>

            {item.kind === 'buy' && (
              <div className="grid grid-cols-2 gap-3">
                <Fact label="Condition (AI graded)" value={item.condition} />
                <Fact label="Size" value={item.size} />
              </div>
            )}

            {item.kind === 'rent' && <RentDetails item={item} date={date} setDate={setDate} />}

            <div className="flex flex-col sm:flex-row gap-3">
              <button type="button" onClick={handleAdd} className="rw-btn rw-btn-primary rw-btn-lg flex-1">
                <ShoppingBag size={18} />
                {cart.has(item.id) ? 'In your bag' : item.kind === 'rent' ? 'Rent this piece' : 'Add to bag'}
              </button>
              {cart.has(item.id) && (
                <Link to="/checkout" onClick={onClose} className="rw-btn rw-btn-outline rw-btn-lg">Checkout</Link>
              )}
            </div>

            {item.trust && <TrustScore trust={item.trust} />}
            {item.kind === 'buy' && <PriceCompare item={item} />}
            {item.kind === 'buy' && <ChecksList item={item} />}

            {item.kind === 'upcycled' && creator && (
              <div className="rw-card p-6 flex items-center gap-4">
                <Initials name={creator.name} className="h-12 w-12 text-lg" />
                <div className="flex-1">
                  <p className="font-semibold">{creator.name}</p>
                  <p className="text-sm text-muted">{creator.specialty} · {creator.city}</p>
                </div>
                <Stars rating={creator.rating} />
              </div>
            )}
            {item.kind === 'upcycled' && (
              <div className="flex gap-3 rounded-2xl border border-line p-4">
                <Sparkles className="shrink-0 text-wine" size={20} />
                <p className="text-sm text-ink-soft">Creator-verified piece. Quality-checked at a ReWear city warehouse before dispatch.</p>
              </div>
            )}

            {item.seller && (
              <div className="rw-card p-5 flex items-center gap-4">
                <Initials name={item.seller.name} className="h-12 w-12 text-lg" />
                <div className="flex-1">
                  <p className="font-semibold">{item.seller.name} <span className="text-xs font-normal text-muted">· verified seller</span></p>
                  <p className="text-sm text-muted flex items-center gap-1"><MapPin size={13} /> {item.seller.city} · {item.seller.sales} items sold</p>
                </div>
                <Stars rating={item.seller.rating} />
              </div>
            )}

            {item.kind !== 'upcycled' && (
              <div className="flex gap-3 rounded-2xl border border-line p-4">
                <Warehouse className="shrink-0 text-wine" size={20} />
                <p className="text-sm text-ink-soft">
                  Ships via a ReWear city warehouse: condition check, cleaning, pressing and packaging before dispatch.
                </p>
              </div>
            )}
            {item.kind === 'buy' && <ReturnsNote />}
            {item.kind === 'rent' && (
              <div className="flex gap-3 rounded-2xl border border-line p-4">
                <ShieldCheck className="shrink-0 text-wine" size={20} />
                <p className="text-sm text-ink-soft">
                  Of the rental fee, ReWear keeps {inr(rentalBreakdown(item.retailValue).rewear)} and the {item.partner ? 'partner' : 'owner'} earns {inr(rentalBreakdown(item.retailValue).partner)}.{' '}
                  <Placeholder title="Split basis to be confirmed: report says 20%/10% of the rental fee, but its worked example uses 20%/10% of retail value">Split basis TBC</Placeholder>
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </Modal>
  );
};

export default ProductModal;
