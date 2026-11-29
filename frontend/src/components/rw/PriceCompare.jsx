import { motion } from 'framer-motion';
import { inr } from '../../lib/rewear';
import { DemoTag } from './ui';

// Visual comparison of the ReWear price against reference prices.
const PriceCompare = ({ item }) => {
  const rows = item.limited
    ? [
        { label: 'Original MRP', value: item.mrp, tone: 'bg-line' },
        { label: 'ReWear price', value: item.price, tone: 'bg-wine', strong: true },
        { label: 'New, first-hand today', value: item.firstHandPrice, tone: 'bg-gold/60' },
      ]
    : [
        item.mrp && { label: 'Original MRP', value: item.mrp, tone: 'bg-line' },
        { label: 'Verified market value', value: item.marketValue, tone: 'bg-rose' },
        { label: 'ReWear price', value: item.price, tone: 'bg-wine', strong: true },
      ].filter(Boolean);

  const max = Math.max(...rows.map((r) => r.value));

  return (
    <div className="rw-card p-6">
      <div className="flex items-center justify-between gap-3 mb-4">
        <span className="text-xs font-bold tracking-[0.16em] uppercase text-ink-soft">AI market-price check</span>
        <DemoTag />
      </div>
      <div className="space-y-3">
        {rows.map((r, i) => (
          <div key={r.label}>
            <div className="flex justify-between text-sm">
              <span className={r.strong ? 'font-semibold text-ink' : 'text-ink-soft'}>{r.label}</span>
              <span className={`tabular-nums ${r.strong ? 'font-bold text-ink' : 'text-ink-soft'}`}>{inr(r.value)}</span>
            </div>
            <div className="mt-1 h-2.5 rounded-full bg-cream overflow-hidden">
              <motion.div
                className={`h-full rounded-full ${r.tone}`}
                initial={{ width: 0 }}
                animate={{ width: `${(r.value / max) * 100}%` }}
                transition={{ duration: 0.9, delay: 0.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm text-ink-soft">
        {item.limited
          ? 'Rare pieces can sell above their original MRP, but ReWear keeps them below the price of a new first-hand piece.'
          : 'Listed at or below its verified market value. Sellers can’t list above it.'}
      </p>
    </div>
  );
};

export default PriceCompare;
