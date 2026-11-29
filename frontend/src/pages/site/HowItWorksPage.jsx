import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown, ArrowRight, Box, Camera, Check, ClipboardCheck, Droplets, Flame, PackageCheck, PackageOpen, RotateCcw, ScanSearch,
  Scale, ShieldCheck, Sparkles, Truck, Undo2, UserRound, Wand2, BadgeCheck,
} from 'lucide-react';
import { AI_PIPELINE, AI_SYSTEMS, RETURNS, WAREHOUSE_STEPS } from '../../data/site';
import { TRUST_WEIGHTS, trustScore } from '../../lib/rewear';
import TrustScore from '../../components/rw/TrustScore';
import { Button, DemoTag, Reveal, Section, SectionHeader } from '../../components/rw/ui';

const PIPELINE_ICONS = [Camera, ScanSearch, ClipboardCheck, Scale, ShieldCheck, BadgeCheck, UserRound];
const SYSTEM_ICONS = { auth: ScanSearch, style: Wand2, price: Scale };
const WAREHOUSE_ICONS = [PackageOpen, ClipboardCheck, Droplets, Flame, Box, Truck, Undo2];
const WAREHOUSE_IMAGES = ['h-warehouse', 'h-rack', 'h-folding', 'h-ironing', 'h-parcel', 'h-parcel', 'h-folding'];

// Auto-advancing index that pauses while the user interacts.
const useCycle = (length, ms) => {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setI((n) => (n + 1) % length), ms);
    return () => clearInterval(id);
  }, [paused, length, ms]);
  return [i, (n) => { setI(n); setPaused(true); }];
};

// ─── Pipeline ────────────────────────────────────────────────────────────────
const Pipeline = () => {
  const [active, select] = useCycle(AI_PIPELINE.length, 1800);
  return (
    <div>
      <ol className="grid grid-cols-1 lg:grid-cols-7 gap-2 lg:gap-0">
        {AI_PIPELINE.map((s, i) => {
          const Icon = PIPELINE_ICONS[i];
          const on = i === active;
          const past = i < active;
          return (
            <li key={s.title} className="relative flex lg:flex-col items-center gap-4 lg:gap-0">
              <button
                type="button" onClick={() => select(i)}
                className={`relative z-10 grid h-14 w-14 lg:h-16 lg:w-16 shrink-0 place-items-center rounded-2xl border-2 transition-all duration-300 ${
                  on ? 'border-wine bg-wine text-white scale-110 shadow-lg' : past ? 'border-wine/40 bg-blush text-wine' : 'border-line bg-paper text-muted'
                }`}
                aria-label={s.title} aria-pressed={on}
              >
                <Icon size={24} />
              </button>
              {i < AI_PIPELINE.length - 1 && (
                <>
                  <span className="hidden lg:block absolute top-8 left-1/2 w-full h-[2px] bg-line">
                    <motion.span className="block h-full bg-wine" animate={{ width: past || on ? '100%' : '0%' }} transition={{ duration: 0.5 }} />
                  </span>
                  <ArrowDown size={16} className="lg:hidden absolute left-[19px] -bottom-3 text-line" />
                </>
              )}
              <div className="lg:mt-4 lg:text-center lg:px-2">
                <p className={`font-semibold leading-tight ${on ? 'text-wine' : 'text-ink'}`}>{s.title}</p>
                <p className="mt-1 text-sm text-muted lg:hidden">{s.body}</p>
              </div>
            </li>
          );
        })}
      </ol>
      <div className="hidden lg:block mt-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            className="mx-auto max-w-xl rounded-2xl bg-blush px-6 py-4 text-center"
          >
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-wine">Step {active + 1} · {AI_PIPELINE[active].title}</span>
            <p className="mt-1 text-lg">{AI_PIPELINE[active].body}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

// ─── Trust score lab ─────────────────────────────────────────────────────────
const SLIDERS = [
  { key: 'authenticity', label: 'Authenticity confidence' },
  { key: 'condition', label: 'Condition accuracy' },
  { key: 'priceFairness', label: 'Price fairness' },
];

const TrustLab = () => {
  const [trust, setTrust] = useState({ authenticity: 96, condition: 92, priceFairness: 95 });
  const [failed, setFailed] = useState(false);
  const score = trustScore(trust);

  return (
    <div className="grid lg:grid-cols-2 gap-8 items-start">
      <div className="rw-card bg-white! p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="rw-h3">Try it</h3>
          <DemoTag>Interactive</DemoTag>
        </div>
        {SLIDERS.map((s) => (
          <label key={s.key} className="block">
            <span className="flex justify-between text-[0.95rem]">
              <span className="font-semibold">{s.label} <span className="font-normal text-muted">· {TRUST_WEIGHTS[s.key] * 100}%</span></span>
              <span className="font-bold tabular-nums">{trust[s.key]}%</span>
            </span>
            <input
              type="range" min={50} max={100} value={trust[s.key]} disabled={failed}
              onChange={(e) => setTrust((t) => ({ ...t, [s.key]: Number(e.target.value) }))}
              className="rw-range mt-2"
            />
          </label>
        ))}
        <div className="rounded-2xl bg-cream p-4 font-mono text-sm sm:text-base overflow-x-auto">
          {failed ? (
            <span className="text-fail font-semibold">Required check failed → no score shown</span>
          ) : (
            <>0.4 × {trust.authenticity} + 0.3 × {trust.condition} + 0.3 × {trust.priceFairness} = <strong>{score}</strong></>
          )}
        </div>
        <label className="flex items-center gap-3 cursor-pointer">
          <input type="checkbox" checked={failed} onChange={(e) => setFailed(e.target.checked)} className="h-5 w-5 accent-[var(--color-fail)]" />
          <span className="font-semibold">Simulate a failed authenticity check</span>
        </label>
      </div>
      <TrustScore trust={trust} failed={failed} failedReason="Hardware and logo engraving don’t match brand reference data." className="bg-white!" />
    </div>
  );
};

// ─── Warehouse process ───────────────────────────────────────────────────────
const WarehouseProcess = () => {
  const [active, select] = useCycle(WAREHOUSE_STEPS.length, 2200);
  const Icon = WAREHOUSE_ICONS[active];
  return (
    <div className="grid lg:grid-cols-[1fr_1.1fr] gap-8 items-stretch">
      <ol className="space-y-2">
        {WAREHOUSE_STEPS.map((s, i) => {
          const StepIcon = WAREHOUSE_ICONS[i];
          const on = i === active;
          return (
            <li key={s.title}>
              <button
                type="button" onClick={() => select(i)} aria-pressed={on}
                className={`flex w-full items-center gap-4 rounded-2xl border px-4 py-3.5 text-left transition-all ${on ? 'border-wine bg-wine text-white' : 'border-line bg-paper hover:border-ink-soft'}`}
              >
                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${on ? 'bg-white/15' : 'bg-blush text-wine'}`}><StepIcon size={19} /></span>
                <span className="font-display text-xl">{String(i + 1).padStart(2, '0')}</span>
                <span className="font-semibold text-[1.02rem]">{s.title}</span>
                {on && <motion.span layoutId="wh-dot" className="ml-auto h-2 w-2 rounded-full bg-rose" />}
              </button>
            </li>
          );
        })}
      </ol>
      <div className="relative min-h-[360px] overflow-hidden rounded-[26px] bg-ink">
        <AnimatePresence mode="wait">
          <motion.img
            key={active}
            src={`/images/${WAREHOUSE_IMAGES[active]}.jpg`} alt=""
            className="absolute inset-0 h-full w-full object-cover"
            initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 0.6, scale: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className="absolute bottom-0 left-0 right-0 p-7 sm:p-9 text-cream"
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
          >
            <Icon size={30} className="text-rose" />
            <p className="mt-3 text-xs font-bold uppercase tracking-[0.16em] text-rose">Step {active + 1} of {WAREHOUSE_STEPS.length}</p>
            <h3 className="mt-1 font-display text-4xl">{WAREHOUSE_STEPS[active].title}</h3>
            <p className="mt-2 max-w-md text-cream/85 text-lg">{WAREHOUSE_STEPS[active].body}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

// ─── Page ────────────────────────────────────────────────────────────────────
const HowItWorksPage = () => (
  <>
    <section data-slide="" className="bg-wine-deep text-cream">
      <div className="rw-container py-20 sm:py-28 grid lg:grid-cols-[1.2fr_1fr] gap-10 items-end">
        <div>
          <span className="rw-eyebrow text-rose! mb-5">How ReWear works</span>
          <h1 className="rw-h1 text-[clamp(2.5rem,5.8vw,5rem)]!">Our biggest product is <span className="italic text-rose">trust.</span></h1>
        </div>
        <p className="rw-lead text-cream/75!">
          Three AI systems, a city warehouse network and 7-day returns work together so you can buy, rent and sell pre-loved fashion with confidence.
        </p>
      </div>
    </section>

    <Section>
      <SectionHeader eyebrow="From upload to buyer" title="Every listing passes the same checks" intro="Click any step, or watch it run." />
      <Reveal><Pipeline /></Reveal>
    </Section>

    <Section className="bg-paper border-y border-line">
      <SectionHeader eyebrow="AI architecture" title="Three AI systems behind every listing" />
      <div className="grid lg:grid-cols-3 gap-4">
        {AI_SYSTEMS.map((s, i) => {
          const Icon = SYSTEM_ICONS[s.key];
          return (
            <Reveal key={s.key} delay={i * 0.08} className="rw-card bg-white! p-7 flex flex-col">
              <div className="flex items-center justify-between">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-wine text-white"><Icon size={22} /></div>
                <span className="font-display text-4xl text-wine/25">{String.fromCharCode(65 + i)}</span>
              </div>
              <h3 className="mt-5 font-display text-2xl">{s.title}</h3>
              <p className="mt-2 text-ink-soft">{s.body}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {s.points.map((p) => (
                  <li key={p} className="inline-flex items-center gap-1.5 rounded-full bg-blush px-3 py-1.5 text-sm font-medium text-wine">
                    <Check size={13} strokeWidth={3} /> {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          );
        })}
      </div>
    </Section>

    <Section id="trust-score">
      <SectionHeader
        eyebrow="The AI Trust Score"
        title="How the score is calculated"
        intro="A buyer-facing score out of 100, weighted 40% authenticity, 30% condition and 30% price fairness. If a required check fails, the item shows “Verification Failed” instead of a misleading partial score."
      />
      <TrustLab />
    </Section>

    <Section id="warehouses" className="bg-blush/50">
      <SectionHeader
        eyebrow="City warehouse network"
        title={<>C2C marketplace <span className="text-wine">+</span> D2C-quality experience</>}
        intro="ReWear stays asset-light: it never owns the inventory. Its city warehouses are quality-control and logistics checkpoints that every order passes through."
      />
      <Reveal className="mb-8 grid sm:grid-cols-3 gap-3">
        {[
          { t: 'Asset-light', d: 'Sellers own the items — ReWear doesn’t hold inventory.' },
          { t: 'Quality checkpoint', d: 'Every item is checked against its AI-verified listing.' },
          { t: 'Logistics hub', d: 'Cleaning, pressing, packaging, dispatch and returns.' },
        ].map((c) => (
          <div key={c.t} className="rounded-2xl bg-white border border-line p-5">
            <p className="font-display text-xl">{c.t}</p>
            <p className="mt-1 text-sm text-ink-soft">{c.d}</p>
          </div>
        ))}
      </Reveal>
      <WarehouseProcess />
    </Section>

    <Section id="returns">
      <div className="grid lg:grid-cols-[auto_1fr] gap-10 lg:gap-16 items-center">
        <Reveal className="mx-auto">
          <div className="relative grid h-56 w-56 sm:h-64 sm:w-64 place-items-center rounded-full bg-gold-soft">
            <div className="absolute inset-3 rounded-full border-2 border-dashed border-gold/40" />
            <div className="text-center">
              <div className="font-display text-[6.5rem] leading-none text-wine">{RETURNS.window}</div>
              <div className="text-sm font-bold uppercase tracking-[0.2em] text-ink-soft">day returns</div>
            </div>
          </div>
        </Reveal>
        <div>
          <SectionHeader className="mb-6!" eyebrow="Buyer protection" title={RETURNS.headline} intro={RETURNS.body} />
          <Reveal>
            <p className="font-semibold mb-3">You can return an item if:</p>
            <ul className="space-y-2.5">
              {RETURNS.covers.map((c) => (
                <li key={c} className="flex gap-3 text-lg"><RotateCcw size={20} className="mt-1 shrink-0 text-wine" /> {c}</li>
              ))}
            </ul>
            <ol className="mt-8 grid sm:grid-cols-4 gap-2">
              {['Raise a return within 7 days', 'Send it back via the city warehouse', 'Inspected against the AI-verified listing', 'Return resolved'].map((s, i) => (
                <li key={s} className="rounded-2xl border border-line bg-paper p-4">
                  <span className="text-xs font-bold text-wine">0{i + 1}</span>
                  <p className="mt-1 text-sm font-semibold leading-snug">{s}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </Section>

    <section data-slide="" className="bg-ink text-cream">
      <div className="rw-container py-20 text-center">
        <Sparkles className="mx-auto text-rose" size={30} />
        <h2 className="mt-4 rw-h2">See the trust layer in action</h2>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button to="/buy" variant="light" size="lg">Browse verified items <ArrowRight size={18} /></Button>
          <Button to="/sell" variant="ghost-light" size="lg"><PackageCheck size={18} /> Try the seller flow</Button>
        </div>
      </div>
    </section>
  </>
);

export default HowItWorksPage;
