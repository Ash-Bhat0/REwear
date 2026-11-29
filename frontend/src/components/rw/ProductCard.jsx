import { motion } from 'framer-motion';
import { Gem, Sparkles } from 'lucide-react';
import { inr, rentalBreakdown } from '../../lib/rewear';
import { lenderLabel } from '../../data/rentals';
import { getCreator } from '../../data/upcycling';
import TrustScore from './TrustScore';

const PriceLine = ({ item }) => {
  if (item.kind === 'rent') {
    const r = rentalBreakdown(item.retailValue);
    return (
      <div>
        <div className="flex items-baseline gap-2">
          <span className="text-lg font-bold text-ink">{inr(r.fee)}</span>
          <span className="text-sm text-muted">rental fee</span>
        </div>
        <p className="text-xs text-muted mt-0.5">Retail {inr(item.retailValue)} · collateral {inr(r.collateral)}</p>
      </div>
    );
  }
  return (
    <div className="flex items-baseline gap-2 flex-wrap">
      <span className="text-lg font-bold text-ink">{inr(item.price)}</span>
      {item.mrp && !item.limited && <span className="text-sm text-muted line-through">{inr(item.mrp)}</span>}
      {item.mrp && !item.limited && (
        <span className="text-xs font-bold text-ok">{Math.round((1 - item.price / item.mrp) * 100)}% off MRP</span>
      )}
      {item.limited && <span className="text-xs text-muted">MRP {inr(item.mrp)}</span>}
    </div>
  );
};

const ProductCard = ({ item, onOpen, index = 0 }) => {
  const creator = item.kind === 'upcycled' ? getCreator(item.creatorId) : null;
  const subtitle =
    item.kind === 'rent' ? lenderLabel(item)
    : item.kind === 'upcycled' ? `by ${creator?.name}`
    : `${item.condition} · ${item.size}`;

  return (
    <motion.button
      type="button"
      onClick={() => onOpen(item)}
      className="group text-left w-full rw-card rw-card-hover overflow-hidden flex flex-col"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index, 8) * 0.04 }}
      aria-label={`${item.brand ?? ''} ${item.name} — view details`}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-blush">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div className="absolute left-3 top-3 flex flex-col items-start gap-2">
          {item.trust && <TrustScore trust={item.trust} compact />}
          {item.kind === 'upcycled' && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-paper/95 px-2.5 py-1 text-xs font-bold text-wine shadow-sm">
              <Sparkles size={13} /> Upcycled
            </span>
          )}
        </div>
        {item.limited && (
          <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-gold px-2.5 py-1 text-xs font-bold text-white">
            <Gem size={12} /> Limited
          </span>
        )}
      </div>
      <div className="p-4 sm:p-5 flex flex-col gap-1.5 flex-1">
        {item.brand && <span className="text-[0.72rem] font-bold tracking-[0.14em] uppercase text-muted">{item.brand}</span>}
        <h3 className="font-sans! text-[1.02rem] font-semibold! leading-snug tracking-normal! text-ink">{item.name}</h3>
        <p className="text-sm text-muted">{subtitle}</p>
        <div className="mt-auto pt-2"><PriceLine item={item} /></div>
      </div>
    </motion.button>
  );
};

export default ProductCard;
