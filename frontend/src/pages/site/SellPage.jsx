import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle, ArrowLeft, ArrowRight, Ban, Camera, Check, CheckCircle2, Gem, ImagePlus, Loader2, RotateCcw, Search, Shirt,
  ShoppingBag, Sparkles, Watch, Footprints,
} from 'lucide-react';
import { AUTH_CHECKS, SELL_STEPS } from '../../data/site';
import { estimateMarketValue, inr, priceFairnessFor, roundDown50, trustScore } from '../../lib/rewear';
import TrustScore from '../../components/rw/TrustScore';
import { Button, DemoTag, Reveal, Section, SectionHeader } from '../../components/rw/ui';

const CURRENT_YEAR = new Date().getFullYear();

const ITEM_TYPES = [
  { value: 'Clothing', icon: Shirt, sample: '/images/p-denim-jacket.jpg' },
  { value: 'Footwear', icon: Footprints, sample: '/images/p-white-sneakers.jpg' },
  { value: 'Bags & accessories', icon: Watch, sample: '/images/p-handbag.jpg' },
  { value: 'Ethnic wear', icon: Sparkles, sample: '/images/p-anarkali.jpg' },
  { value: 'Jewellery', icon: Gem, sample: '/images/p-gold-chain.jpg' },
];

const BRANDS = ["Levi's", 'Zara', 'Nike', 'Fabindia', 'H&M', 'Hidesign', 'Ray-Ban', 'Raymond', 'Biba', 'Fossil', 'Other'];
const SELF_CONDITIONS = ['Like New', 'Excellent', 'Very Good', 'Good'];
const PHOTO_SLOTS = ['Front', 'Back', 'Brand label / tag', 'Close-up detail'];

const AI_GRADE = (self, yearsOld) => {
  // The AI grades independently of what the seller claims.
  const order = SELF_CONDITIONS;
  const idx = order.indexOf(self);
  return yearsOld >= 2 && idx === 0 ? order[1] : self;
};

const GRADE_NOTES = {
  'Like New': ['No visible wear', 'Original shape retained', 'Labels crisp'],
  Excellent: ['Very light wear at high-contact areas', 'No stains or tears', 'Hardware intact'],
  'Very Good': ['Light fading consistent with age', 'No tears or holes', 'Minor pilling'],
  Good: ['Visible wear and fading', 'Small repairable marks', 'Structurally sound'],
};

// ─── Step shells ─────────────────────────────────────────────────────────────
const StepTitle = ({ n, title, sub }) => (
  <div className="mb-7">
    <span className="text-xs font-bold uppercase tracking-[0.16em] text-muted">Step {n} of {SELL_STEPS.length}</span>
    <h2 className="mt-2 font-display text-3xl sm:text-4xl">{title}</h2>
    {sub && <p className="mt-2 text-ink-soft">{sub}</p>}
  </div>
);

const Field = ({ label, children }) => (
  <label className="block">
    <span className="rw-label">{label}</span>
    {children}
  </label>
);

// Runs a list of checks one after another, then calls onDone.
const useSequentialChecks = (active, count, failAt, onDone) => {
  const [done, setDone] = useState(0);
  useEffect(() => {
    if (!active) return;
    let i = 0;
    let finish;
    const id = setInterval(() => {
      i += 1;
      setDone(i);
      if (i >= count || i - 1 === failAt) {
        clearInterval(id);
        finish = setTimeout(onDone, 500);
      }
    }, 650);
    return () => { clearInterval(id); clearTimeout(finish); setDone(0); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);
  return done;
};

const CheckRow = ({ label, state, detail }) => (
  <li className="flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3">
    <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${
      state === 'pass' ? 'bg-ok text-white' : state === 'fail' ? 'bg-fail text-white' : 'bg-cream text-muted'
    }`}>
      {state === 'pass' && <Check size={16} strokeWidth={3} />}
      {state === 'fail' && <Ban size={16} />}
      {state === 'running' && <Loader2 size={16} className="animate-spin" />}
      {state === 'idle' && <span className="h-1.5 w-1.5 rounded-full bg-muted" />}
    </span>
    <span className="flex-1 font-medium">{label}</span>
    <span className={`text-sm ${state === 'fail' ? 'text-fail font-semibold' : 'text-muted'}`}>{detail}</span>
  </li>
);

// ─── Page ────────────────────────────────────────────────────────────────────
const initialForm = {
  type: 'Clothing',
  brand: "Levi's",
  name: 'Type III Trucker Jacket',
  mrp: 4999,
  year: CURRENT_YEAR - 2,
  size: 'M',
  condition: 'Like New',
  counterfeit: false,
};

const SellPage = () => {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(initialForm);
  const [photos, setPhotos] = useState({});
  const [authResult, setAuthResult] = useState(null); // 'pass' | 'fail'
  const [researchDone, setResearchDone] = useState(false);
  const [price, setPrice] = useState('');
  const [submitted, setSubmitted] = useState(null); // { ok, price }

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const yearsOld = Math.max(0, CURRENT_YEAR - Number(form.year || CURRENT_YEAR));
  const grade = AI_GRADE(form.condition, yearsOld);
  const marketValue = useMemo(
    () => estimateMarketValue({ mrp: Number(form.mrp) || 0, condition: grade, yearsOld }),
    [form.mrp, grade, yearsOld]
  );
  const suggested = roundDown50(marketValue * 0.92);
  const sample = ITEM_TYPES.find((t) => t.value === form.type)?.sample;
  const authScore = form.brand === 'Other' ? 91 : 96;
  const conditionScore = grade === form.condition ? 95 : 92;

  const failAt = form.counterfeit ? 1 : -1; // logo check
  const authDone = useSequentialChecks(step === 3, AUTH_CHECKS.length, failAt, () =>
    setAuthResult(form.counterfeit ? 'fail' : 'pass')
  );
  const researchSteps = ['Identifying the original product', 'Looking up original MRP', 'Scanning comparable resale listings', 'Calculating verified market value'];
  const researchCount = useSequentialChecks(step === 5, researchSteps.length, -1, () => setResearchDone(true));

  const reset = () => {
    setStep(0); setForm(initialForm); setPhotos({}); setAuthResult(null); setResearchDone(false); setPrice(''); setSubmitted(null);
  };

  const goto = (n) => {
    if (n === 3) setAuthResult(null);
    if (n === 5) setResearchDone(false);
    setStep(n);
  };

  const photoCount = Object.keys(photos).length;
  const canNext = [
    true,
    form.name.trim() && Number(form.mrp) > 0 && form.year,
    photoCount === PHOTO_SLOTS.length,
    authResult === 'pass',
    true,
    researchDone,
    submitted?.ok,
    false,
  ][step];

  const submitPrice = (value = price) => {
    const n = Number(String(value).replace(/[^\d]/g, ''));
    if (!n) return;
    setPrice(String(n));
    setSubmitted({ ok: n <= marketValue, price: n });
  };

  const onPhoto = (slot, file) => {
    if (!file) return;
    setPhotos((p) => ({ ...p, [slot]: URL.createObjectURL(file) }));
  };

  const finalTrust = submitted?.ok
    ? { authenticity: authScore, condition: conditionScore, priceFairness: priceFairnessFor(submitted.price, marketValue) }
    : null;

  return (
    <>
      <section className="border-b border-line bg-paper">
        <div className="rw-container py-12 sm:py-16 grid lg:grid-cols-[1.2fr_1fr] gap-8 items-end">
          <div>
            <span className="rw-eyebrow mb-4">Sell on ReWear</span>
            <h1 className="rw-h2">Turn your wardrobe into income — with AI doing the hard part.</h1>
          </div>
          <p className="text-ink-soft">
            Upload an item and watch ReWear authenticate it, grade its condition and check its market price before it goes live.
            Price it above market value and the AI will stop the listing. <DemoTag className="ml-1">Simulated AI</DemoTag>
          </p>
        </div>
      </section>

      <section className="rw-section pt-10! sm:pt-14!">
        <div className="rw-container grid lg:grid-cols-[260px_1fr] gap-8 lg:gap-12">
          {/* Stepper */}
          <aside className="lg:sticky lg:top-28 self-start">
            <div className="lg:hidden mb-2 flex items-center justify-between text-sm font-semibold">
              <span>{SELL_STEPS[step]}</span><span className="text-muted">{step + 1} / {SELL_STEPS.length}</span>
            </div>
            <div className="lg:hidden h-2 rounded-full bg-line overflow-hidden">
              <motion.div className="h-full bg-wine rounded-full" animate={{ width: `${((step + 1) / SELL_STEPS.length) * 100}%` }} />
            </div>
            <ol className="hidden lg:block space-y-1">
              {SELL_STEPS.map((s, i) => {
                const state = i < step ? 'done' : i === step ? 'current' : 'todo';
                return (
                  <li key={s} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 ${state === 'current' ? 'bg-blush' : ''}`}>
                    <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold ${
                      state === 'done' ? 'bg-wine text-white' : state === 'current' ? 'bg-ink text-white' : 'bg-line text-muted'
                    }`}>
                      {state === 'done' ? <Check size={14} strokeWidth={3} /> : i + 1}
                    </span>
                    <span className={`text-[0.95rem] ${state === 'todo' ? 'text-muted' : 'text-ink font-semibold'}`}>{s}</span>
                  </li>
                );
              })}
            </ol>
          </aside>

          {/* Panel */}
          <div className="rw-card bg-white! p-6 sm:p-10 min-h-[560px] flex flex-col">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.3 }}
                className="flex-1"
              >
                {step === 0 && (
                  <>
                    <StepTitle n={1} title="What are you selling?" sub="Choose the type of item you’d like to list." />
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {ITEM_TYPES.map((t) => (
                        <button
                          key={t.value} type="button" onClick={() => set('type', t.value)}
                          className={`rounded-2xl border-2 p-5 text-left transition-colors ${form.type === t.value ? 'border-wine bg-blush' : 'border-line hover:border-ink-soft'}`}
                          aria-pressed={form.type === t.value}
                        >
                          <t.icon size={24} className="text-wine" />
                          <p className="mt-3 font-semibold">{t.value}</p>
                        </button>
                      ))}
                    </div>
                  </>
                )}

                {step === 1 && (
                  <>
                    <StepTitle n={2} title="Brand & details" sub="These help the AI find the original product and its market price." />
                    <div className="grid sm:grid-cols-2 gap-4">
                      <Field label="Brand">
                        <select className="rw-input" value={form.brand} onChange={(e) => set('brand', e.target.value)}>
                          {BRANDS.map((b) => <option key={b}>{b}</option>)}
                        </select>
                      </Field>
                      <Field label="Item name">
                        <input className="rw-input" value={form.name} onChange={(e) => set('name', e.target.value)} aria-invalid={!form.name.trim()} />
                      </Field>
                      <Field label="Original price (MRP, ₹)">
                        <input className="rw-input" inputMode="numeric" value={form.mrp} onChange={(e) => set('mrp', e.target.value.replace(/[^\d]/g, ''))} aria-invalid={!(Number(form.mrp) > 0)} />
                      </Field>
                      <Field label="Year purchased">
                        <select className="rw-input" value={form.year} onChange={(e) => set('year', Number(e.target.value))}>
                          {Array.from({ length: 8 }, (_, i) => CURRENT_YEAR - i).map((y) => <option key={y}>{y}</option>)}
                        </select>
                      </Field>
                      <Field label="Size">
                        <input className="rw-input" value={form.size} onChange={(e) => set('size', e.target.value)} />
                      </Field>
                      <Field label="Condition (your view)">
                        <select className="rw-input" value={form.condition} onChange={(e) => set('condition', e.target.value)}>
                          {SELF_CONDITIONS.map((c) => <option key={c}>{c}</option>)}
                        </select>
                      </Field>
                    </div>
                    <label className="mt-6 flex items-start gap-3 rounded-2xl border border-dashed border-gold/60 bg-gold-soft/50 p-4 cursor-pointer">
                      <input type="checkbox" className="mt-1 h-4 w-4 accent-[var(--color-fail)]" checked={form.counterfeit} onChange={(e) => set('counterfeit', e.target.checked)} />
                      <span>
                        <span className="font-semibold">Demo: simulate a counterfeit item</span>
                        <span className="block text-sm text-ink-soft">Shows what happens when an item fails AI authentication.</span>
                      </span>
                    </label>
                  </>
                )}

                {step === 2 && (
                  <>
                    <StepTitle n={3} title="Add photos" sub="Four angles let the AI inspect stitching, logos, labels and hardware." />
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {PHOTO_SLOTS.map((slot) => (
                        <label key={slot} className="group relative aspect-[3/4] cursor-pointer overflow-hidden rounded-2xl border-2 border-dashed border-line bg-cream hover:border-wine transition-colors">
                          {photos[slot] ? (
                            <img src={photos[slot]} alt={slot} className="h-full w-full object-cover" />
                          ) : (
                            <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-3 text-center text-sm text-muted">
                              <ImagePlus size={24} /> {slot}
                            </span>
                          )}
                          {photos[slot] && <span className="absolute bottom-2 left-2 rounded-full bg-paper/95 px-2 py-0.5 text-xs font-semibold">{slot}</span>}
                          <input type="file" accept="image/*" className="sr-only" onChange={(e) => onPhoto(slot, e.target.files?.[0])} />
                        </label>
                      ))}
                    </div>
                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <button type="button" className="rw-btn rw-btn-outline" onClick={() => setPhotos(Object.fromEntries(PHOTO_SLOTS.map((s) => [s, sample])))}>
                        <Camera size={17} /> Use sample photos
                      </button>
                      <span className="text-sm text-muted">{photoCount} of {PHOTO_SLOTS.length} added</span>
                    </div>
                  </>
                )}

                {step === 3 && (
                  <>
                    <StepTitle n={4} title="AI authentication" sub={`Comparing your photos with ${form.brand} brand reference data.`} />
                    <ul className="space-y-2.5">
                      {AUTH_CHECKS.map((c, i) => {
                        const failed = form.counterfeit && i === failAt && authDone > i;
                        const state = failed ? 'fail' : authDone > i ? 'pass' : authDone === i && !(form.counterfeit && authDone > failAt) ? 'running' : 'idle';
                        const detail = failed ? 'Mismatch with brand reference' : state === 'pass' ? `${94 + ((i * 3) % 5)}% match` : state === 'running' ? 'Checking…' : '';
                        return <CheckRow key={c} label={c} state={state} detail={detail} />;
                      })}
                    </ul>
                    {authResult === 'fail' && (
                      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-6 space-y-4">
                        <TrustScore failed failedReason="Logo proportions and placement don’t match brand reference data." />
                        <p className="text-ink-soft">This item can’t be listed on ReWear. Counterfeit and misdescribed items never reach buyers.</p>
                        <button type="button" onClick={reset} className="rw-btn rw-btn-outline"><RotateCcw size={16} /> Start over</button>
                      </motion.div>
                    )}
                    {authResult === 'pass' && (
                      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6 flex items-center gap-2 font-semibold text-ok">
                        <CheckCircle2 size={20} /> Authenticity confirmed — {authScore}% confidence
                      </motion.p>
                    )}
                  </>
                )}

                {step === 4 && (
                  <>
                    <StepTitle n={5} title="Condition grading" sub="The AI grades condition from your photos — independently of what you selected." />
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="rounded-2xl bg-cream p-5">
                        <p className="text-xs font-bold uppercase tracking-wider text-muted">You said</p>
                        <p className="mt-1 font-display text-3xl">{form.condition}</p>
                      </div>
                      <div className="rounded-2xl bg-blush p-5">
                        <p className="text-xs font-bold uppercase tracking-wider text-wine">AI graded</p>
                        <p className="mt-1 font-display text-3xl text-wine">{grade}</p>
                      </div>
                    </div>
                    {grade !== form.condition && (
                      <p className="mt-4 flex gap-2 text-sm text-ink-soft"><AlertTriangle size={17} className="shrink-0 text-gold" /> Adjusted because the item is {yearsOld} years old and shows light wear in the photos. Buyers see the AI grade, so expectations are accurate.</p>
                    )}
                    <ul className="mt-6 space-y-2">
                      {GRADE_NOTES[grade].map((n) => <li key={n} className="flex items-center gap-2"><Check size={16} className="text-ok" /> {n}</li>)}
                    </ul>
                    <p className="mt-6 text-sm text-muted">Condition accuracy: <strong className="text-ink">{conditionScore}%</strong></p>
                  </>
                )}

                {step === 5 && (
                  <>
                    <StepTitle n={6} title="Market-price check" sub="ReWear researches what this item is actually worth today." />
                    <ul className="space-y-2.5">
                      {researchSteps.map((s, i) => (
                        <CheckRow key={s} label={s} state={researchCount > i ? 'pass' : researchCount === i ? 'running' : 'idle'} detail="" />
                      ))}
                    </ul>
                    {researchDone && (
                      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-6 grid sm:grid-cols-3 gap-3">
                        <div className="rounded-2xl bg-cream p-4">
                          <p className="text-xs font-bold uppercase tracking-wider text-muted">Original found</p>
                          <p className="mt-1 font-semibold">{form.brand} {form.name}</p>
                          <p className="text-sm text-muted">MRP {inr(Number(form.mrp))}</p>
                        </div>
                        <div className="rounded-2xl bg-cream p-4">
                          <p className="text-xs font-bold uppercase tracking-wider text-muted">Comparable resale</p>
                          <p className="mt-1 font-semibold">{inr(roundDown50(marketValue * 0.85))} – {inr(roundDown50(marketValue * 1.08))}</p>
                          <p className="text-sm text-muted">{grade} condition</p>
                        </div>
                        <div className="rounded-2xl bg-wine p-4 text-cream">
                          <p className="text-xs font-bold uppercase tracking-wider text-rose">Verified market value</p>
                          <p className="mt-1 font-display text-3xl">{inr(marketValue)}</p>
                        </div>
                      </motion.div>
                    )}
                  </>
                )}

                {step === 6 && (
                  <>
                    <StepTitle n={7} title="Set your price" sub={`Verified market value: ${inr(marketValue)}. You can price at or below it.`} />
                    <form onSubmit={(e) => { e.preventDefault(); submitPrice(); }} className="flex flex-col sm:flex-row gap-3">
                      <div className="relative flex-1">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-semibold text-muted">₹</span>
                        <input
                          className="rw-input pl-9! text-xl! font-bold" inputMode="numeric" placeholder={String(suggested)}
                          value={price} onChange={(e) => { setPrice(e.target.value.replace(/[^\d]/g, '')); setSubmitted(null); }}
                          aria-label="Your asking price"
                        />
                      </div>
                      <button type="submit" className="rw-btn rw-btn-primary rw-btn-lg" disabled={!price}>Check price</button>
                    </form>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button type="button" className="rw-chip" onClick={() => submitPrice(suggested)}>Use suggested {inr(suggested)}</button>
                      <button type="button" className="rw-chip" onClick={() => submitPrice(roundDown50(marketValue * 1.35))}>Demo: try {inr(roundDown50(marketValue * 1.35))}</button>
                    </div>

                    <AnimatePresence mode="wait">
                      {submitted && !submitted.ok && (
                        <motion.div key="blocked" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                          className="mt-6 rounded-2xl border-2 border-fail/40 bg-fail-soft p-6">
                          <p className="flex items-center gap-2 font-display text-2xl text-fail"><Ban size={22} /> Listing blocked</p>
                          <p className="mt-2 text-ink">
                            {inr(submitted.price)} is <strong>{Math.round((submitted.price / marketValue - 1) * 100)}% above</strong> the verified market value of {inr(marketValue)}.
                          </p>
                          <p className="mt-2 text-ink-soft">ReWear doesn’t allow above-market listings, so buyers always pay a fair price. Lower your price to continue.</p>
                          <button type="button" className="rw-btn rw-btn-primary mt-4" onClick={() => submitPrice(suggested)}>Use suggested {inr(suggested)}</button>
                        </motion.div>
                      )}
                      {submitted?.ok && (
                        <motion.div key="ok" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                          className="mt-6 rounded-2xl border-2 border-ok/30 bg-blush p-6">
                          <p className="flex items-center gap-2 font-display text-2xl text-wine"><CheckCircle2 size={22} /> Price approved</p>
                          <p className="mt-2 text-ink-soft">{inr(submitted.price)} is within the verified market value. Price fairness: <strong className="text-ink">{priceFairnessFor(submitted.price, marketValue)}%</strong></p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                )}

                {step === 7 && finalTrust && (
                  <>
                    <StepTitle n={8} title="Listing approved" sub="Your item is live with its verification report." />
                    <div className="grid md:grid-cols-[220px_1fr] gap-6 items-start">
                      <div className="rw-card overflow-hidden">
                        <img src={photos.Front} alt="" className="aspect-[4/5] w-full object-cover" />
                        <div className="p-4">
                          <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">{form.brand}</p>
                          <p className="font-semibold leading-snug">{form.name}</p>
                          <p className="text-sm text-muted">{grade} · {form.size}</p>
                          <p className="mt-2 text-lg font-bold">{inr(submitted.price)}</p>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <TrustScore trust={finalTrust} />
                        <p className="text-sm text-ink-soft">
                          Trust Score {trustScore(finalTrust)} = 40% authenticity + 30% condition + 30% price fairness.
                          When it sells, the item goes to your nearest ReWear city warehouse for checking, cleaning, pressing and packaging.
                        </p>
                      </div>
                    </div>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <button type="button" onClick={reset} className="rw-btn rw-btn-primary"><RotateCcw size={16} /> List another item</button>
                      <Button to="/buy" variant="outline"><ShoppingBag size={16} /> See it on Buy</Button>
                    </div>
                  </>
                )}
              </motion.div>
            </AnimatePresence>

            {step < 7 && !(step === 3 && authResult === 'fail') && (
              <div className="mt-10 flex items-center justify-between border-t border-line pt-6">
                <button type="button" onClick={() => goto(Math.max(0, step - 1))} disabled={step === 0} className="rw-btn rw-btn-outline">
                  <ArrowLeft size={16} /> Back
                </button>
                <button type="button" onClick={() => goto(step + 1)} disabled={!canNext} className="rw-btn rw-btn-primary">
                  {step === 2 ? 'Run AI checks' : step === 4 ? 'Check market price' : step === 6 ? 'Publish listing' : 'Continue'} <ArrowRight size={16} />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <Section className="bg-paper border-t border-line">
        <SectionHeader
          eyebrow="Why sellers trust ReWear"
          title="Fair for buyers. Effortless for sellers."
          intro="Market-price enforcement is one of ReWear’s key differentiators: it protects buyers from inflated prices and keeps the marketplace honest."
        />
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { icon: Search, title: 'AI finds the original', body: 'Brand, model and original MRP — identified from your details and photos.' },
            { icon: Ban, title: 'Above-market listings are blocked', body: 'If the asking price is above verified market value, the AI explains why and suggests a fair price.' },
            { icon: Sparkles, title: 'Pricing research is shown to buyers', body: 'Every listing carries its market-price check, so buyers know they’re paying fairly.' },
          ].map((c, i) => (
            <Reveal key={c.title} delay={i * 0.07} className="rw-card p-7 bg-white!">
              <c.icon className="text-wine" size={24} />
              <h3 className="mt-4 font-display text-2xl">{c.title}</h3>
              <p className="mt-2 text-ink-soft">{c.body}</p>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
};

export default SellPage;
