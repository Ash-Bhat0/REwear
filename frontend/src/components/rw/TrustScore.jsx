import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ShieldCheck, ShieldX } from 'lucide-react';
import { TRUST_WEIGHTS, trustScore } from '../../lib/rewear';
import { CountUp, DemoTag } from './ui';

const ROWS = [
  { key: 'authenticity', label: 'Authenticity' },
  { key: 'condition', label: 'Condition' },
  { key: 'priceFairness', label: 'Price fairness' },
];

const scoreColor = (s) => (s >= 90 ? 'var(--color-ok)' : s >= 75 ? 'var(--color-gold)' : 'var(--color-clay)');

const Ring = ({ score, failed, size = 132 }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const r = 54;
  return (
    <div ref={ref} className="relative shrink-0" style={{ width: size, height: size }}>
      <svg viewBox="0 0 128 128" width={size} height={size} className="-rotate-90">
        <circle cx="64" cy="64" r={r} fill="none" stroke="var(--color-line)" strokeWidth="10" />
        {!failed && (
          <motion.circle
            cx="64" cy="64" r={r} fill="none" strokeWidth="10" strokeLinecap="round"
            stroke={scoreColor(score)}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: inView ? score / 100 : 0 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          />
        )}
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        {failed ? (
          <ShieldX size={size * 0.32} className="text-fail" />
        ) : (
          <div>
            <div className="font-display leading-none" style={{ fontSize: size * 0.32 }}>
              <CountUp to={score} />
            </div>
            <div className="text-xs font-semibold text-muted mt-1">/ 100</div>
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * Buyer-facing AI Trust Score.
 * If a required verification check fails, no partial score is shown.
 */
const TrustScore = ({ trust, failed = false, failedReason, compact = false, showWeights = true, className = '' }) => {
  const score = failed ? null : trustScore(trust);

  if (compact) {
    return failed ? (
      <span className={`inline-flex items-center gap-1.5 rounded-full bg-fail-soft px-2.5 py-1 text-xs font-bold text-fail ${className}`}>
        <ShieldX size={13} /> Verification Failed
      </span>
    ) : (
      <span className={`inline-flex items-center gap-1.5 rounded-full bg-paper/95 px-2.5 py-1 text-xs font-bold text-wine shadow-sm ${className}`}>
        <ShieldCheck size={13} /> Trust {score}
      </span>
    );
  }

  return (
    <div className={`rw-card p-6 sm:p-7 ${failed ? '!border-fail/40 !bg-fail-soft/40' : ''} ${className}`}>
      <div className="flex items-center justify-between gap-3 mb-5">
        <span className="text-xs font-bold tracking-[0.16em] uppercase text-ink-soft">AI Trust Score</span>
        <DemoTag />
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-6">
        <Ring score={score ?? 0} failed={failed} />

        {failed ? (
          <div className="text-center sm:text-left">
            <p className="font-display text-2xl text-fail">Verification Failed</p>
            <p className="mt-2 text-ink-soft">{failedReason || 'A required verification check did not pass.'}</p>
            <p className="mt-3 text-sm text-muted">No score is shown when a required check fails, so buyers are never shown a misleading partial score.</p>
          </div>
        ) : (
          <div className="w-full flex-1 space-y-4">
            {ROWS.map((row, i) => (
              <div key={row.key}>
                <div className="flex items-baseline justify-between text-sm">
                  <span className="font-semibold text-ink">
                    {row.label}
                    {showWeights && <span className="ml-2 font-normal text-muted">weight {TRUST_WEIGHTS[row.key] * 100}%</span>}
                  </span>
                  <span className="font-bold tabular-nums">{trust[row.key]}%</span>
                </div>
                <div className="mt-1.5 h-2 rounded-full bg-line overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: scoreColor(trust[row.key]) }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${trust[row.key]}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TrustScore;
