import { useState } from 'react';
import { motion } from 'framer-motion';
import { inr, rentalBreakdown, RENTAL } from '../../lib/rewear';
import { DemoTag, Placeholder } from './ui';

const PRESETS = [25000, 50000, 100000, 165000];
const MIN = 10000;
const MAX = 300000;

const Segment = ({ pct, className, label, value, delay }) => (
  <motion.div
    className={`relative h-full ${className}`}
    initial={false}
    animate={{ width: `${pct}%` }}
    transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    title={`${label}: ${value}`}
  />
);

const RentalCalculator = ({ initial = 50000 }) => {
  const [value, setValue] = useState(initial);
  const r = rentalBreakdown(value);
  const total = RENTAL.collateral * 100;

  const setClamped = (v) => {
    const n = Number(String(v).replace(/[^\d]/g, ''));
    if (Number.isNaN(n)) return;
    setValue(Math.min(MAX * 10, n));
  };

  return (
    <div className="rw-card p-6 sm:p-9 bg-white!">
      <div className="flex items-center justify-between gap-3 mb-6">
        <h3 className="rw-h3">Rental calculator</h3>
        <DemoTag>Interactive demo</DemoTag>
      </div>

      <label className="rw-label" htmlFor="retail-value">Retail value of the item</label>
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="relative sm:w-56">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-semibold text-muted">₹</span>
          <input
            id="retail-value"
            inputMode="numeric"
            className="rw-input pl-9! text-xl! font-bold tabular-nums"
            value={value.toLocaleString('en-IN')}
            onChange={(e) => setClamped(e.target.value)}
          />
        </div>
        <input
          type="range" min={MIN} max={MAX} step={1000}
          value={Math.min(Math.max(value, MIN), MAX)}
          onChange={(e) => setValue(Number(e.target.value))}
          className="rw-range flex-1"
          aria-label="Retail value slider"
        />
      </div>
      <div className="mt-3 rw-scroll-x">
        {PRESETS.map((p) => (
          <button key={p} type="button" className="rw-chip" aria-pressed={value === p} onClick={() => setValue(p)}>
            {inr(p)}{p === 50000 && ' · report example'}
          </button>
        ))}
      </div>

      {/* Collateral bar */}
      <div className="mt-8">
        <div className="flex justify-between text-sm font-semibold text-ink-soft mb-2">
          <span>Collateral paid upfront (130%)</span>
          <span className="text-ink tabular-nums">{inr(r.collateral)}</span>
        </div>
        <div className="flex h-12 sm:h-14 overflow-hidden rounded-2xl">
          <Segment pct={(100 / total) * 100} className="bg-rose" label="Refunded" value={inr(r.refund)} delay={0} />
          <Segment pct={(20 / total) * 100} className="bg-wine" label="ReWear" value={inr(r.rewear)} delay={0.05} />
          <Segment pct={(10 / total) * 100} className="bg-gold" label="Partner" value={inr(r.partner)} delay={0.1} />
        </div>
        <div className="mt-2 flex text-xs font-semibold text-muted">
          <span style={{ width: `${(100 / total) * 100}%` }}>100% · refunded on safe return</span>
          <span>30% · rental fee</span>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3">
        {[
          { label: 'Collateral', value: r.collateral, note: '130% of retail', tone: 'text-ink' },
          { label: 'Refunded', value: r.refund, note: 'On safe return', tone: 'text-ok' },
          { label: 'Rental fee', value: r.fee, note: 'What renting costs', tone: 'text-ink' },
          { label: 'Fee split', value: null, note: '', tone: '' },
        ].map((c) =>
          c.value !== null ? (
            <div key={c.label} className="rounded-2xl bg-cream p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-muted">{c.label}</div>
              <div className={`mt-1 text-xl sm:text-2xl font-bold tabular-nums ${c.tone}`}>{inr(c.value)}</div>
              <div className="text-xs text-muted">{c.note}</div>
            </div>
          ) : (
            <div key={c.label} className="rounded-2xl bg-cream p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-muted">Fee split</div>
              <div className="mt-1 flex items-center gap-2 text-sm font-semibold">
                <span className="h-2.5 w-2.5 rounded-full bg-wine" /> ReWear <span className="ml-auto tabular-nums">{inr(r.rewear)}</span>
              </div>
              <div className="mt-1 flex items-center gap-2 text-sm font-semibold">
                <span className="h-2.5 w-2.5 rounded-full bg-gold" /> Partner <span className="ml-auto tabular-nums">{inr(r.partner)}</span>
              </div>
            </div>
          )
        )}
      </div>

      <p className="mt-5 text-sm text-muted flex flex-wrap items-center gap-2">
        Split shown as in the business report’s worked example (₹50,000 → ₹10,000 ReWear, ₹5,000 partner).
        <Placeholder title="Report text says 20%/10% of the rental fee; its worked example uses 20%/10% of retail value. Confirm which is correct.">Split basis TBC</Placeholder>
      </p>
    </div>
  );
};

export default RentalCalculator;
