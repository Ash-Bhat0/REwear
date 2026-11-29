import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight, BadgeCheck, Recycle, RotateCcw, Scale, ShieldCheck, Sparkles, Warehouse, Shirt, Tag, Gem, Scissors, Wand2,
} from 'lucide-react';
import { BRAND, CIRCULAR_FLOW, LINEAR_FLOW, PILLARS, WAREHOUSE_STEPS } from '../../data/site';
import { products } from '../../data/products';
import { rentalBreakdown, inr } from '../../lib/rewear';
import ProductCard from '../../components/rw/ProductCard';
import ProductModal from '../../components/rw/ProductModal';
import TrustScore from '../../components/rw/TrustScore';
import { Button, DemoTag, Reveal, Section, SectionHeader } from '../../components/rw/ui';

const PILLAR_ICONS = { ai: ShieldCheck, price: Scale, qc: Warehouse, returns: RotateCcw, circular: Recycle };
const FEATURED_IDS = ['b02', 'L01', 'b14', 'b10'];
const HERO_ITEM = products.find((p) => p.id === 'b02');

// ─── Hero ────────────────────────────────────────────────────────────────────
const Hero = () => (
  <section data-slide="" className="relative overflow-hidden">
    <div className="rw-container grid lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-16 items-center pt-10 pb-20 sm:pt-16 lg:pt-20 lg:pb-28">
      <div>
        <motion.span
          className="rw-eyebrow mb-6"
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
        >
          AI-verified pre-loved fashion
        </motion.span>
        <motion.h1
          className="rw-h1"
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
        >
          Wear It.<br />
          <span className="italic text-wine">Share It.</span><br />
          Renew It.
        </motion.h1>
        <motion.p
          className="rw-lead mt-7 max-w-xl"
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
        >
          {BRAND.promise} Every piece checked by AI for authenticity, condition and a fair market price.
        </motion.p>
        <motion.div
          className="mt-9 flex flex-wrap gap-3"
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }}
        >
          <Button to="/buy" size="lg">Explore Buy <ArrowRight size={18} /></Button>
          <Button to="/rent" size="lg" variant="outline">Explore Rent</Button>
          <Button to="/build-your-look" size="lg" variant="outline"><Wand2 size={18} /> Build Your Look</Button>
        </motion.div>
        <motion.ul
          className="mt-10 grid grid-cols-2 sm:flex sm:flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-ink-soft"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.45 }}
        >
          {['AI verified', 'Market-checked prices', 'Buy + Rent', '7-day returns'].map((t) => (
            <li key={t} className="flex items-center gap-2"><BadgeCheck size={17} className="text-wine" /> {t}</li>
          ))}
        </motion.ul>
      </div>

      {/* Visual */}
      <motion.div
        className="relative mx-auto w-full max-w-[540px]"
        initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.1 }}
      >
        <div className="grid grid-cols-[1.25fr_1fr] gap-4">
          <div className="row-span-2 overflow-hidden rounded-[28px] bg-blush">
            <img src="/images/r-silk-saree.jpg" alt="Woman in a silk saree" className="h-full w-full object-cover" />
          </div>
          <div className="overflow-hidden rounded-[28px] bg-blush aspect-[4/5]">
            <img src="/images/p-blazer.jpg" alt="Woman in a beige blazer" className="h-full w-full object-cover" />
          </div>
          <div className="overflow-hidden rounded-[28px] bg-blush aspect-[4/5]">
            <img src="/images/p-denim-jacket.jpg" alt="Denim trucker jacket" className="h-full w-full object-cover" />
          </div>
        </div>

        <motion.div
          className="absolute -left-4 sm:-left-10 bottom-8 w-[230px] rounded-3xl bg-paper p-4 shadow-[0_24px_60px_-20px_rgba(26,29,23,.45)] border border-line"
          animate={{ y: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="flex items-center justify-between">
            <span className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-ink-soft">AI Trust Score</span>
            <ShieldCheck size={16} className="text-ok" />
          </div>
          <div className="mt-1 flex items-baseline gap-1">
            <span className="font-display text-5xl leading-none">94</span><span className="text-sm text-muted">/100</span>
          </div>
          <div className="mt-3 space-y-1.5 text-xs">
            {[['Authenticity', 96], ['Condition', 92], ['Price fairness', 95]].map(([l, v]) => (
              <div key={l} className="flex items-center gap-2">
                <span className="w-24 text-ink-soft">{l}</span>
                <span className="h-1.5 flex-1 rounded-full bg-line overflow-hidden"><span className="block h-full bg-ok rounded-full" style={{ width: `${v}%` }} /></span>
                <span className="w-8 text-right font-semibold tabular-nums">{v}%</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="absolute -right-2 sm:-right-6 top-8 rounded-2xl bg-wine text-cream px-4 py-3 shadow-xl"
          animate={{ y: [0, 8, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        >
          <div className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-rose">Market-checked</div>
          <div className="mt-0.5 font-semibold">{inr(HERO_ITEM.price)} <span className="text-cream/60 line-through text-sm font-normal">{inr(HERO_ITEM.mrp)}</span></div>
        </motion.div>
      </motion.div>
    </div>
  </section>
);

// ─── Core message ────────────────────────────────────────────────────────────
const CoreMessage = () => (
  <section data-slide="" className="bg-wine-deep text-cream">
    <div className="rw-container py-24 sm:py-32">
      <Reveal className="max-w-5xl">
        <span className="rw-eyebrow text-rose! mb-8">Why ReWear exists</span>
        <blockquote className="font-display text-[clamp(1.9rem,4.4vw,3.6rem)] leading-[1.15] tracking-tight">
          “Every wardrobe in India has clothes it will never wear again — and a drawer somewhere else that’s missing exactly that piece.
          <span className="text-rose"> ReWear is the market that connects the two.”</span>
        </blockquote>
        <p className="mt-10 max-w-2xl text-lg text-cream/70">
          Our biggest product isn’t clothing. It’s <strong className="text-cream">trust</strong> — the confidence to buy, rent or sell pre-loved fashion
          from a stranger, knowing it’s genuine, as described and fairly priced.
        </p>
      </Reveal>
    </div>
  </section>
);

// ─── Loop ────────────────────────────────────────────────────────────────────
const LoopDiagram = () => {
  const [active, setActive] = useState(null);
  const size = 380;
  const c = size / 2;
  const r = 140;
  return (
    <div className="relative mx-auto" style={{ width: '100%', maxWidth: size }}>
      <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-auto" role="img" aria-label="ReWear circular fashion loop">
        <defs>
          <marker id="loop-arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" fill="var(--color-wine)" />
          </marker>
        </defs>
        <motion.circle
          cx={c} cy={c} r={r} fill="none" stroke="var(--color-rose)" strokeWidth="2" strokeDasharray="4 8"
          animate={{ rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          style={{ originX: '50%', originY: '50%' }}
        />
        {CIRCULAR_FLOW.map((_, i) => {
          const a1 = ((i / CIRCULAR_FLOW.length) * 360 - 90 + 14) * (Math.PI / 180);
          const a2 = (((i + 1) / CIRCULAR_FLOW.length) * 360 - 90 - 14) * (Math.PI / 180);
          return (
            <path
              key={i}
              d={`M ${c + r * Math.cos(a1)} ${c + r * Math.sin(a1)} A ${r} ${r} 0 0 1 ${c + r * Math.cos(a2)} ${c + r * Math.sin(a2)}`}
              fill="none" stroke="var(--color-wine)" strokeWidth="2.2" markerEnd="url(#loop-arrow)"
            />
          );
        })}
        <text x={c} y={c - 8} textAnchor="middle" className="font-display" fontSize="34" fill="var(--color-ink)">ReWear</text>
        <text x={c} y={c + 20} textAnchor="middle" fontSize="13" fontWeight="600" letterSpacing="2" fill="var(--color-muted)">THE LOOP</text>
      </svg>
      {CIRCULAR_FLOW.map((step, i) => {
        const a = ((i / CIRCULAR_FLOW.length) * 360 - 90) * (Math.PI / 180);
        const x = ((c + r * Math.cos(a)) / size) * 100;
        const y = ((c + r * Math.sin(a)) / size) * 100;
        return (
          <motion.button
            key={step}
            type="button"
            onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(null)} onFocus={() => setActive(i)} onBlur={() => setActive(null)}
            className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full px-4 py-2 text-sm sm:text-base font-semibold shadow-sm transition-colors ${
              active === i ? 'bg-wine text-white' : 'bg-paper text-ink border border-line'
            }`}
            style={{ left: `${x}%`, top: `${y}%` }}
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 + i * 0.12, type: 'spring', stiffness: 260, damping: 20 }}
          >
            {step}
          </motion.button>
        );
      })}
    </div>
  );
};

const Loop = () => (
  <Section className="bg-cream">
    <div className="grid lg:grid-cols-2 gap-14 items-center">
      <div>
        <SectionHeader
          className="mb-8!"
          eyebrow="Circular by design"
          title="Fashion that keeps coming back around"
          intro="Traditional fashion ends in the bin. ReWear keeps every garment moving between wardrobes."
        />
        <Reveal>
          <div className="rw-card p-6">
            <div className="text-xs font-bold uppercase tracking-[0.16em] text-muted mb-3">Traditional fashion</div>
            <div className="flex flex-wrap items-center gap-2">
              {LINEAR_FLOW.map((s, i) => (
                <span key={s} className="flex items-center gap-2">
                  <span className={`rounded-full px-3.5 py-1.5 text-sm font-semibold ${s === 'Discard' ? 'bg-fail-soft text-fail' : 'bg-cream text-ink-soft'}`}>{s}</span>
                  {i < LINEAR_FLOW.length - 1 && <ArrowRight size={15} className="text-muted" />}
                </span>
              ))}
            </div>
            <div className="text-xs font-bold uppercase tracking-[0.16em] text-wine mt-6 mb-3">ReWear</div>
            <div className="flex flex-wrap items-center gap-2">
              {['Produce', 'Buy', 'Wear', 'Resell', 'Rent', 'Reuse', 'Upcycle', 'Resell'].map((s, i, arr) => (
                <span key={`${s}-${i}`} className="flex items-center gap-2">
                  <span className="rounded-full bg-blush px-3.5 py-1.5 text-sm font-semibold text-wine">{s}</span>
                  {i < arr.length - 1 && <ArrowRight size={15} className="text-wine/60" />}
                </span>
              ))}
              <Recycle size={18} className="text-wine" />
            </div>
          </div>
        </Reveal>
      </div>
      <Reveal delay={0.1}><LoopDiagram /></Reveal>
    </div>
  </Section>
);

// ─── Ways to ReWear ──────────────────────────────────────────────────────────
const WAYS = [
  { title: 'Buy', body: 'AI-verified pre-loved fashion at market-checked prices.', to: '/buy', icon: Tag, image: '/images/p-loafers.jpg' },
  { title: 'Rent', body: 'Jewellery, sarees and occasion wear — without buying outright.', to: '/rent', icon: Gem, image: '/images/r-kundan.jpg' },
  { title: 'Sell', body: 'List in minutes. AI authenticates, grades and prices it fairly.', to: '/sell', icon: Shirt, image: '/images/h-rack.jpg' },
  { title: 'Upcycle', body: 'Send old clothes to creators, or buy one-of-a-kind reworks.', to: '/upcycling', icon: Scissors, image: '/images/u-patch-jacket.jpg' },
  { title: 'Build Your Look', body: 'AI styling that turns a mood into a full outfit.', to: '/build-your-look', icon: Wand2, image: '/images/p-anarkali.jpg' },
];

const Ways = () => (
  <Section className="bg-paper border-y border-line">
    <SectionHeader eyebrow="One platform" title="Five ways to ReWear" intro="Buy, rent, sell, upcycle and style — all in one trusted marketplace." />
    <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {WAYS.map((w, i) => (
        <Reveal key={w.title} delay={i * 0.06}>
          <Link to={w.to} className="group relative block h-full min-h-[300px] lg:min-h-[380px] overflow-hidden rounded-[24px] bg-ink">
            <img src={w.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-75 transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
            <div className="relative flex h-full flex-col justify-end p-6 text-cream">
              <w.icon size={22} className="mb-3 text-rose" />
              <h3 className="font-display text-3xl">{w.title}</h3>
              <p className="mt-2 text-sm text-cream/80">{w.body}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-rose group-hover:gap-2.5 transition-all">
                Explore <ArrowRight size={15} />
              </span>
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  </Section>
);

// ─── Why ReWear ──────────────────────────────────────────────────────────────
const Why = () => (
  <Section>
    <SectionHeader eyebrow="Why ReWear?" title="Five promises behind every piece" align="center" />
    <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {PILLARS.map((p, i) => {
        const Icon = PILLAR_ICONS[p.key];
        return (
          <Reveal key={p.key} delay={i * 0.07}>
            <div className="rw-card h-full p-6 sm:p-7">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-blush text-wine"><Icon size={22} /></div>
              <h3 className="mt-5 font-display text-2xl">{p.title}</h3>
              <p className="mt-2 text-[0.95rem] text-ink-soft">{p.body}</p>
            </div>
          </Reveal>
        );
      })}
    </div>
  </Section>
);

// ─── Trust spotlight ─────────────────────────────────────────────────────────
const TrustSpotlight = () => (
  <Section className="bg-blush/60">
    <div className="grid lg:grid-cols-2 gap-12 items-center">
      <div>
        <SectionHeader
          className="mb-6!"
          eyebrow="The AI Trust Score"
          title="One number that earns your trust"
          intro="Before a listing goes live, ReWear's AI checks three things and combines them into one buyer-facing score."
        />
        <Reveal>
          <ul className="space-y-3 text-lg">
            <li className="flex gap-3"><span className="font-display text-wine w-14">40%</span> Authenticity confidence</li>
            <li className="flex gap-3"><span className="font-display text-wine w-14">30%</span> Condition accuracy</li>
            <li className="flex gap-3"><span className="font-display text-wine w-14">30%</span> Price fairness</li>
          </ul>
          <div className="mt-8"><Button to="/how-it-works#trust-score" variant="outline">See how it works <ArrowRight size={16} /></Button></div>
        </Reveal>
      </div>
      <Reveal delay={0.1}>
        <TrustScore trust={{ authenticity: 96, condition: 92, priceFairness: 95 }} className="bg-white! shadow-[0_30px_80px_-40px_rgba(74,4,4,.5)]" />
      </Reveal>
    </div>
  </Section>
);

// ─── Featured ────────────────────────────────────────────────────────────────
const Featured = ({ onOpen }) => (
  <Section>
    <SectionHeader
      eyebrow="Fresh on ReWear"
      title="Verified this week"
      action={<Button to="/buy" variant="outline">Shop all <ArrowRight size={16} /></Button>}
    />
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
      {FEATURED_IDS.map((id, i) => {
        const p = products.find((x) => x.id === id);
        return <ProductCard key={id} item={p} onOpen={onOpen} index={i} />;
      })}
    </div>
  </Section>
);

// ─── Rent teaser ─────────────────────────────────────────────────────────────
const RentTeaser = () => {
  const r = rentalBreakdown(50000);
  return (
    <Section className="bg-wine-deep text-cream">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="relative order-2 lg:order-1">
          <img src="/images/r-lehenga.jpg" alt="Bride in a red lehenga" className="w-full max-h-[560px] object-cover rounded-[28px]" />
          <div className="absolute bottom-5 left-5 right-5 sm:right-auto sm:w-72 rounded-2xl bg-paper text-ink p-5 shadow-xl">
            <div className="flex justify-between items-center"><span className="text-xs font-bold uppercase tracking-[0.16em] text-muted">Example · ₹50,000 piece</span><DemoTag /></div>
            <dl className="mt-3 space-y-1.5 text-sm">
              <div className="flex justify-between"><dt>Collateral (130%)</dt><dd className="font-semibold">{inr(r.collateral)}</dd></div>
              <div className="flex justify-between text-ok"><dt>Refunded on return</dt><dd className="font-semibold">{inr(r.refund)}</dd></div>
              <div className="flex justify-between text-base border-t border-line pt-1.5"><dt className="font-semibold">Rental fee</dt><dd className="font-bold">{inr(r.fee)}</dd></div>
            </dl>
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <SectionHeader
            light
            className="mb-8!"
            eyebrow="Rent on ReWear"
            title="The wedding look, without the wedding price"
            intro="Rent high-value jewellery, sarees and occasion wear. Pay refundable collateral, wear it, return it — and get the retail value back."
          />
          <Reveal className="flex flex-wrap gap-3">
            <Button to="/rent" variant="light" size="lg">Explore Rent <ArrowRight size={18} /></Button>
            <Button to="/rent#calculator" variant="ghost-light" size="lg">Try the calculator</Button>
          </Reveal>
        </div>
      </div>
    </Section>
  );
};

// ─── Build Your Look teaser ──────────────────────────────────────────────────
const LookTeaser = () => (
  <Section>
    <div className="grid lg:grid-cols-[1fr_1.1fr] gap-12 items-center">
      <div>
        <SectionHeader
          className="mb-8!"
          eyebrow="Build Your Look"
          title="Tell us the vibe. AI builds the outfit."
          intro="Pick a mood, an occasion and an aesthetic — Old Money, Streetwear, Y2K, Festive — and get a complete look from ReWear inventory. Or upload something you own and we’ll complete it."
        />
        <Reveal><Button to="/build-your-look" size="lg"><Sparkles size={18} /> Try Build Your Look</Button></Reveal>
      </div>
      <Reveal delay={0.1}>
        <div className="grid grid-cols-3 gap-3">
          {['/images/p-blazer.jpg', '/images/p-linen-shirt.jpg', '/images/p-wide-trousers.jpg', '/images/p-loafers.jpg', '/images/p-handbag.jpg', '/images/p-watch.jpg'].map((src, i) => (
            <motion.div
              key={src}
              className="overflow-hidden rounded-2xl bg-blush aspect-[4/5]"
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <img src={src} alt="" className="h-full w-full object-cover" />
            </motion.div>
          ))}
        </div>
        <p className="mt-3 text-center text-sm text-muted">Old Money · Work · Confident <DemoTag className="ml-2" /></p>
      </Reveal>
    </div>
  </Section>
);

// ─── Warehouse strip ─────────────────────────────────────────────────────────
const WarehouseStrip = () => (
  <Section className="bg-paper border-y border-line">
    <SectionHeader
      eyebrow="City warehouse network"
      title={<>C2C marketplace. <span className="italic text-wine">D2C-quality</span> experience.</>}
      intro="ReWear doesn’t own the clothes — but every order passes through a ReWear city warehouse before it reaches you."
      action={<Button to="/how-it-works#warehouses" variant="outline">See the process <ArrowRight size={16} /></Button>}
    />
    <ol className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
      {WAREHOUSE_STEPS.map((s, i) => (
        <Reveal as="li" key={s.title} delay={i * 0.05} className="rw-card p-5">
          <span className="font-display text-3xl text-wine/40">{String(i + 1).padStart(2, '0')}</span>
          <p className="mt-2 font-semibold leading-snug">{s.title}</p>
        </Reveal>
      ))}
    </ol>
  </Section>
);

// ─── Returns + CTA ───────────────────────────────────────────────────────────
const ReturnsBanner = () => (
  <Section>
    <Reveal>
      <div className="grid md:grid-cols-[auto_1fr_auto] items-center gap-8 rounded-[32px] bg-gold-soft p-8 sm:p-12">
        <div className="grid h-28 w-28 place-items-center rounded-full bg-paper border border-line">
          <div className="text-center"><div className="font-display text-5xl leading-none text-wine">7</div><div className="text-xs font-bold uppercase tracking-widest text-muted">days</div></div>
        </div>
        <div>
          <h2 className="rw-h2">Not as described? Send it back.</h2>
          <p className="rw-lead mt-3 max-w-2xl">Return any item within 7 days if it doesn’t match its AI-verified listing description.</p>
        </div>
        <Button to="/how-it-works#returns" variant="outline" size="lg">How returns work</Button>
      </div>
    </Reveal>
  </Section>
);

const ClosingCta = () => (
  <section data-slide="" className="relative overflow-hidden bg-ink text-cream">
    <img src="/images/h-wardrobe.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
    <div className="relative rw-container py-28 sm:py-36 text-center">
      <Reveal>
        <span className="rw-eyebrow text-rose! justify-center mb-6">ReWear</span>
        <h2 className="font-display text-[clamp(2.6rem,7vw,6rem)] leading-[1.02]">Wear It. Share It. Renew It.</h2>
        <p className="rw-lead text-cream/75! mt-6 max-w-2xl mx-auto">Got questions, ideas or a partnership in mind? We’d love to hear from you.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button to="/contact" variant="light" size="lg">Start the Conversation <ArrowRight size={18} /></Button>
          <Button to="/sell" variant="ghost-light" size="lg">Start selling</Button>
        </div>
      </Reveal>
    </div>
  </section>
);

const HomePage = () => {
  const [selected, setSelected] = useState(null);
  return (
    <>
      <Hero />
      <CoreMessage />
      <Loop />
      <Ways />
      <Why />
      <TrustSpotlight />
      <Featured onOpen={setSelected} />
      <RentTeaser />
      <LookTeaser />
      <WarehouseStrip />
      <ReturnsBanner />
      <ClosingCta />
      <ProductModal item={selected} onClose={() => setSelected(null)} />
    </>
  );
};

export default HomePage;
