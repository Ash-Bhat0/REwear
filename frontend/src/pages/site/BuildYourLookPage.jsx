import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, RefreshCw, ShoppingBag, Sparkles, Upload, Wand2 } from 'lucide-react';
import { products } from '../../data/products';
import { rentals } from '../../data/rentals';
import { upcycled, getCreator } from '../../data/upcycling';
import { AESTHETICS, FITS, MOODS, OCCASIONS, OWNED_PRESETS, SLOT_LABELS, UPLOAD_TYPES } from '../../data/looks';
import { buildLook, inr, rentalBreakdown } from '../../lib/rewear';
import { useCart } from '../../context/CartContext';
import ProductModal from '../../components/rw/ProductModal';
import { DemoTag, Reveal, Section, SectionHeader } from '../../components/rw/ui';

const INVENTORY = [...products, ...rentals, ...upcycled];
const THINKING = ['Reading the brief', `Scanning ${INVENTORY.length} verified pieces`, 'Balancing colour & silhouette', 'Checking Trust Scores'];

const ChipGroup = ({ label, options, value, onChange }) => (
  <fieldset>
    <legend className="rw-label">{label}</legend>
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button key={o.value} type="button" className="rw-chip" aria-pressed={value === o.value} onClick={() => onChange(o.value)} title={o.note}>
          {o.label}
        </button>
      ))}
    </div>
  </fieldset>
);

const Thinking = () => {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => Math.min(n + 1, THINKING.length - 1)), 380);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="flex min-h-[420px] flex-col items-center justify-center gap-6 text-center">
      <div className="relative h-24 w-24">
        <motion.span className="absolute inset-0 rounded-full border-4 border-blush border-t-wine" animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }} />
        <Sparkles className="absolute inset-0 m-auto text-wine" size={30} />
      </div>
      <AnimatePresence mode="wait">
        <motion.p key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="font-display text-2xl">
          {THINKING[i]}…
        </motion.p>
      </AnimatePresence>
    </div>
  );
};

const LookTile = ({ item, onOpen, index }) => {
  const isRent = item.kind === 'rent';
  const label = item.brand ?? getCreator(item.creatorId)?.name;
  return (
    <motion.button
      type="button" onClick={() => onOpen(item)}
      className="group text-left rw-card overflow-hidden bg-white! rw-card-hover"
      initial={{ opacity: 0, y: 20, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: index * 0.09, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-blush">
        <img src={item.image} alt={item.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <span className="absolute left-2.5 top-2.5 rounded-full bg-paper/95 px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-wider">{SLOT_LABELS[item.slot]}</span>
        {isRent && <span className="absolute right-2.5 top-2.5 rounded-full bg-gold px-2.5 py-1 text-[0.7rem] font-bold text-white">RENT</span>}
        {item.kind === 'upcycled' && <span className="absolute right-2.5 top-2.5 rounded-full bg-wine px-2.5 py-1 text-[0.7rem] font-bold text-white">UPCYCLED</span>}
      </div>
      <div className="p-3.5">
        <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-muted truncate">{label}</p>
        <p className="text-sm font-semibold leading-snug line-clamp-2">{item.name}</p>
        <p className="mt-1 text-sm font-bold">{isRent ? `${inr(rentalBreakdown(item.retailValue).fee)} fee` : inr(item.price)}</p>
      </div>
    </motion.button>
  );
};

const ResultBoard = ({ look, owned, onOpen, onShuffle, summary }) => {
  const cart = useCart();
  const buyTotal = look.items.filter((i) => i.kind !== 'rent').reduce((s, i) => s + i.price, 0);
  const rentFees = look.items.filter((i) => i.kind === 'rent').reduce((s, i) => s + rentalBreakdown(i.retailValue).fee, 0);

  if (!look.items.length) {
    return (
      <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
        <p className="font-display text-2xl">No strong match in today’s inventory.</p>
        <p className="mt-2 text-ink-soft">Try a different aesthetic or occasion.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">Your look</p>
          <h3 className="mt-1 font-display text-3xl">{summary}</h3>
        </div>
        <div className="flex items-center gap-3 rounded-2xl bg-blush px-4 py-2.5">
          <span className="font-display text-3xl text-wine">{look.match}%</span>
          <span className="text-xs font-semibold leading-tight text-wine">style<br />match</span>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
        {owned && (
          <motion.div
            className="rw-card overflow-hidden border-2! border-dashed! border-wine/40! bg-blush/50!"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          >
            <div className="aspect-[4/5] grid place-items-center bg-blush overflow-hidden">
              {owned.image ? <img src={owned.image} alt="Your item" className="h-full w-full object-cover" /> : <span className="text-6xl">{owned.emoji}</span>}
            </div>
            <div className="p-3.5">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-wine">You own</p>
              <p className="text-sm font-semibold">{owned.label}</p>
            </div>
          </motion.div>
        )}
        {look.items.map((item, i) => <LookTile key={item.id} item={item} onOpen={onOpen} index={i} />)}
      </div>

      <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-line bg-paper p-5">
        <div className="text-sm text-ink-soft">
          {buyTotal > 0 && <div>Buy pieces: <strong className="text-ink text-base">{inr(buyTotal)}</strong></div>}
          {rentFees > 0 && <div>Rental fees: <strong className="text-ink text-base">{inr(rentFees)}</strong> <span className="text-muted">+ refundable collateral</span></div>}
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={onShuffle} className="rw-btn rw-btn-outline"><RefreshCw size={16} /> Shuffle</button>
          <button type="button" onClick={() => cart.addMany(look.items)} className="rw-btn rw-btn-primary"><ShoppingBag size={16} /> Add look to bag</button>
        </div>
      </div>
    </div>
  );
};

const label = (list, v) => list.find((o) => o.value === v)?.label;

const BuildYourLookPage = () => {
  const [mode, setMode] = useState('trend');
  const [prefs, setPrefs] = useState({ fit: 'women', aesthetic: 'old-money', occasion: 'work', mood: 'confident' });
  const [ownedId, setOwnedId] = useState('o3');
  const [upload, setUpload] = useState(null); // { image, slot }
  const [ctlFit, setCtlFit] = useState('unisex');
  const [request, setRequest] = useState(null); // what was last generated
  const [thinking, setThinking] = useState(false);
  const [shuffle, setShuffle] = useState(0);
  const [selected, setSelected] = useState(null);
  const resultsRef = useRef(null);

  const setPref = (k, v) => setPrefs((p) => ({ ...p, [k]: v }));

  const generate = () => {
    const owned = mode === 'complete'
      ? upload
        ? (() => { const t = UPLOAD_TYPES.find((u) => u.slot === upload.slot); return { label: 'Your photo', image: upload.image, ...t }; })()
        : OWNED_PRESETS.find((o) => o.id === ownedId)
      : null;
    setRequest({ mode, prefs: { ...prefs }, owned, fit: ctlFit });
    setShuffle(0);
    setThinking(true);
    setTimeout(() => setThinking(false), 1600);
    // On narrow screens the results sit below the controls
    if (window.innerWidth < 1024) resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const look = useMemo(() => {
    if (!request) return null;
    if (request.mode === 'trend') return buildLook(INVENTORY, request.prefs, { shuffle });
    const o = request.owned;
    const exclude = o.slot === 'onepiece' ? ['onepiece', 'top', 'bottom'] : [o.slot];
    return buildLook(INVENTORY, { fit: request.fit, aesthetic: o.aesthetic, occasion: o.occasion }, { exclude, shuffle });
  }, [request, shuffle]);

  const summary = request?.mode === 'trend'
    ? `${label(AESTHETICS, request.prefs.aesthetic)} · ${label(OCCASIONS, request.prefs.occasion)} · ${label(MOODS, request.prefs.mood)}`
    : request ? `Completing your ${request.owned.label.toLowerCase()}` : '';

  return (
    <>
      <section className="relative overflow-hidden bg-ink text-cream">
        <img src="/images/h-editorial.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-35" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-transparent" />
        <div className="relative rw-container py-20 sm:py-28">
          <span className="rw-eyebrow text-rose! mb-5">Build Your Look · AI styling</span>
          <h1 className="rw-h1 max-w-3xl text-[clamp(2.5rem,5.6vw,4.8rem)]!">From a mood to a full outfit — in seconds.</h1>
          <p className="rw-lead text-cream/75! mt-6 max-w-xl">
            Pick a trend and let ReWear’s styling engine build a look from verified inventory, or upload something you own and we’ll complete it.
          </p>
          <div className="mt-6"><DemoTag>Simulated AI results</DemoTag></div>
        </div>
      </section>

      <section data-slide="" className="rw-section">
        <div className="rw-container">
          <div className="mb-8 inline-flex rounded-full border border-line bg-paper p-1" role="tablist">
            {[
              { v: 'trend', l: 'Trend-to-Outfit', i: Wand2 },
              { v: 'complete', l: 'Complete-the-Look', i: Camera },
            ].map((t) => (
              <button
                key={t.v} type="button" role="tab" aria-selected={mode === t.v} onClick={() => setMode(t.v)}
                className={`inline-flex items-center gap-2 rounded-full px-4 sm:px-6 py-2.5 text-sm sm:text-base font-semibold transition-colors ${mode === t.v ? 'bg-wine text-white' : 'text-ink-soft hover:text-ink'}`}
              >
                <t.i size={17} /> {t.l}
              </button>
            ))}
          </div>

          <div className="grid lg:grid-cols-[380px_1fr] gap-8">
            {/* Controls */}
            <div className="rw-card p-6 sm:p-7 space-y-6 self-start lg:sticky lg:top-28">
              {mode === 'trend' ? (
                <>
                  <ChipGroup label="Style" options={FITS} value={prefs.fit} onChange={(v) => setPref('fit', v)} />
                  <ChipGroup label="Aesthetic" options={AESTHETICS} value={prefs.aesthetic} onChange={(v) => setPref('aesthetic', v)} />
                  <ChipGroup label="Occasion" options={OCCASIONS} value={prefs.occasion} onChange={(v) => setPref('occasion', v)} />
                  <ChipGroup label="Mood" options={MOODS} value={prefs.mood} onChange={(v) => setPref('mood', v)} />
                </>
              ) : (
                <>
                  <fieldset>
                    <legend className="rw-label">Pick something you own</legend>
                    <div className="grid grid-cols-2 gap-2">
                      {OWNED_PRESETS.map((o) => (
                        <button
                          key={o.id} type="button" onClick={() => { setOwnedId(o.id); setUpload(null); }}
                          aria-pressed={!upload && ownedId === o.id}
                          className={`flex items-center gap-2 rounded-xl border-2 px-3 py-2.5 text-left text-sm font-medium transition-colors ${!upload && ownedId === o.id ? 'border-wine bg-blush' : 'border-line hover:border-ink-soft'}`}
                        >
                          <span className="text-xl">{o.emoji}</span> {o.label}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                  <div>
                    <span className="rw-label">…or upload a photo</span>
                    <label className={`flex cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed px-4 py-3 transition-colors ${upload ? 'border-wine bg-blush' : 'border-line hover:border-wine'}`}>
                      {upload ? <img src={upload.image} alt="" className="h-14 w-12 rounded-lg object-cover" /> : <Upload size={20} className="text-muted" />}
                      <span className="text-sm font-medium">{upload ? 'Photo added — tap to change' : 'Your item or your outfit'}</span>
                      <input
                        type="file" accept="image/*" className="sr-only"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) setUpload({ image: URL.createObjectURL(f), slot: 'top' });
                        }}
                      />
                    </label>
                    {upload && (
                      <label className="mt-3 block">
                        <span className="rw-label">What is it? <span className="font-normal text-muted">(demo can’t analyse photos)</span></span>
                        <select className="rw-input" value={upload.slot} onChange={(e) => setUpload((u) => ({ ...u, slot: e.target.value }))}>
                          {UPLOAD_TYPES.map((t) => <option key={t.slot} value={t.slot}>{t.label}</option>)}
                        </select>
                      </label>
                    )}
                  </div>
                  <ChipGroup label="Style" options={FITS} value={ctlFit} onChange={setCtlFit} />
                </>
              )}
              <button type="button" onClick={generate} className="rw-btn rw-btn-primary rw-btn-lg w-full">
                <Sparkles size={18} /> {mode === 'trend' ? 'Build my look' : 'Complete my look'}
              </button>
            </div>

            {/* Results */}
            <div ref={resultsRef} className="rw-card bg-white! p-6 sm:p-8 min-h-[480px] scroll-mt-24">
              {thinking ? (
                <Thinking />
              ) : look ? (
                <ResultBoard
                  look={look}
                  owned={request.mode === 'complete' ? request.owned : null}
                  onOpen={setSelected}
                  onShuffle={() => setShuffle((s) => s + 1)}
                  summary={summary}
                />
              ) : (
                <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                  <div className="grid h-20 w-20 place-items-center rounded-full bg-blush text-wine"><Wand2 size={32} /></div>
                  <p className="mt-6 font-display text-3xl">Your outfit will appear here</p>
                  <p className="mt-2 max-w-sm text-ink-soft">
                    {mode === 'trend' ? 'Choose a style, aesthetic, occasion and mood, then hit “Build my look”.' : 'Pick or upload something you own, then hit “Complete my look”.'}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Section className="bg-paper border-t border-line">
        <SectionHeader eyebrow="How the styling engine works" title="Two ways to get dressed with AI" />
        <div className="grid md:grid-cols-2 gap-4">
          <Reveal className="rw-card p-8 bg-white!">
            <Wand2 className="text-wine" size={26} />
            <h3 className="mt-4 font-display text-3xl">Trend-to-Outfit</h3>
            <p className="mt-3 text-ink-soft">Choose a mood, style, occasion and aesthetic. The engine matches every slot of an outfit — top, bottom, layer, shoes and accessories — to verified ReWear inventory, mixing buy, rent and upcycled pieces.</p>
          </Reveal>
          <Reveal delay={0.08} className="rw-card p-8 bg-white!">
            <Camera className="text-wine" size={26} />
            <h3 className="mt-4 font-display text-3xl">Complete-the-Look</h3>
            <p className="mt-3 text-ink-soft">Start from something already in your wardrobe — or a photo of yourself — and get matching ReWear pieces that complete the outfit around it.</p>
          </Reveal>
        </div>
      </Section>

      <ProductModal item={selected} onClose={() => setSelected(null)} />
    </>
  );
};

export default BuildYourLookPage;
