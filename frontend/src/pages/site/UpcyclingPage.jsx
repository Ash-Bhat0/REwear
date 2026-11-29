import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Palette, ScrollText, Users } from 'lucide-react';
import { creators, upcycled } from '../../data/upcycling';
import { UPCYCLE_STEPS } from '../../data/site';
import ProductCard from '../../components/rw/ProductCard';
import ProductModal from '../../components/rw/ProductModal';
import { Button, DemoTag, Reveal, Section, SectionHeader, Stars } from '../../components/rw/ui';

const GARMENTS = ['Denim jacket', 'Jeans', 'Shirt', 'Saree', 'Kurta', 'T-shirt', 'Other'];

const CommissionForm = () => {
  const [form, setForm] = useState({ garment: 'Jeans', creator: creators[0].id, brief: 'requirements', notes: '' });
  const [done, setDone] = useState(false);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const creator = creators.find((c) => c.id === form.creator);

  if (done) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="rw-card bg-white! p-8 text-center">
        <CheckCircle2 size={48} className="mx-auto text-ok" />
        <h3 className="mt-4 font-display text-3xl">Request sent to {creator.name}</h3>
        <p className="mt-3 text-ink-soft max-w-md mx-auto">
          In the full product, you’d receive a pickup slot for your {form.garment.toLowerCase()} and {creator.name} would confirm the brief.
          Typical turnaround: {creator.turnaround}.
        </p>
        <div className="mt-4"><DemoTag>Demo — no request was sent</DemoTag></div>
        <button type="button" onClick={() => { setDone(false); set('notes', ''); }} className="rw-btn rw-btn-outline mt-6">Start another</button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={(e) => { e.preventDefault(); setDone(true); }} className="rw-card bg-white! p-6 sm:p-8 space-y-5">
      <div className="flex items-center justify-between gap-3">
        <h3 className="rw-h3">Commission a redesign</h3>
        <DemoTag />
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="rw-label">What are you sending?</span>
          <select className="rw-input" value={form.garment} onChange={(e) => set('garment', e.target.value)}>
            {GARMENTS.map((g) => <option key={g}>{g}</option>)}
          </select>
        </label>
        <label className="block">
          <span className="rw-label">Creator</span>
          <select className="rw-input" value={form.creator} onChange={(e) => set('creator', e.target.value)}>
            {creators.map((c) => <option key={c.id} value={c.id}>{c.name} — {c.specialty}</option>)}
          </select>
        </label>
      </div>
      <fieldset>
        <legend className="rw-label">Your brief</legend>
        <div className="grid sm:grid-cols-2 gap-3">
          {[
            { v: 'requirements', t: 'I have requirements', d: 'Tell the creator exactly what you want.', i: ScrollText },
            { v: 'freedom', t: 'Creative freedom', d: 'Let the creator surprise you.', i: Palette },
          ].map((o) => (
            <button
              key={o.v} type="button" onClick={() => set('brief', o.v)} aria-pressed={form.brief === o.v}
              className={`flex gap-3 rounded-2xl border-2 p-4 text-left transition-colors ${form.brief === o.v ? 'border-wine bg-blush' : 'border-line hover:border-ink-soft'}`}
            >
              <o.i size={20} className="mt-0.5 shrink-0 text-wine" />
              <span><span className="block font-semibold">{o.t}</span><span className="text-sm text-ink-soft">{o.d}</span></span>
            </button>
          ))}
        </div>
      </fieldset>
      {form.brief === 'requirements' && (
        <label className="block">
          <span className="rw-label">Requirements</span>
          <textarea
            className="rw-input min-h-28" value={form.notes} onChange={(e) => set('notes', e.target.value)}
            placeholder="e.g. Turn these jeans into a tote bag with a leather strap"
            required
          />
        </label>
      )}
      <button type="submit" className="rw-btn rw-btn-primary rw-btn-lg w-full">Send to {creator.name} <ArrowRight size={18} /></button>
    </form>
  );
};

const UpcyclingPage = () => {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <section data-slide="" className="relative overflow-hidden">
        <div className="rw-container grid lg:grid-cols-2 gap-12 items-center py-14 sm:py-20">
          <div>
            <span className="rw-eyebrow mb-5">Upcycling & creator marketplace</span>
            <h1 className="rw-h1 text-[clamp(2.5rem,5.4vw,4.6rem)]!">Old clothes. <span className="italic text-wine">New stories.</span></h1>
            <p className="rw-lead mt-6 max-w-xl">
              Send a garment you no longer wear to an independent creator and get it back redesigned — or shop one-of-a-kind upcycled pieces made from pre-loved fashion.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="#commission" size="lg">Send something to a creator <ArrowRight size={18} /></Button>
              <Button href="#shop" variant="outline" size="lg">Shop upcycled</Button>
            </div>
          </div>
          <div className="relative">
            <img src="/images/h-tailor.jpg" alt="Vintage sewing machine" className="w-full aspect-[4/3] object-cover rounded-[28px]" />
            <img src="/images/u-patch-bag.jpg" alt="Patchwork denim tote" className="absolute -bottom-8 -left-4 sm:-left-8 w-36 sm:w-48 aspect-[4/5] object-cover rounded-2xl border-4 border-cream shadow-xl" />
          </div>
        </div>
      </section>

      <Section className="bg-paper border-y border-line">
        <SectionHeader eyebrow="How it works" title="Five steps to a one-of-one" />
        <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {UPCYCLE_STEPS.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.06} className="rw-card bg-white! p-6">
              <span className="font-display text-4xl text-wine/35">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-3 font-display text-xl">{s.title}</h3>
              <p className="mt-2 text-[0.95rem] text-ink-soft">{s.body}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section id="shop">
        <SectionHeader
          eyebrow="Shop upcycled"
          title="Reworked by creators, verified by ReWear"
          intro="Upcycled denim, reworked shirts, patchwork bags and custom jackets."
          action={<DemoTag>Demo listings</DemoTag>}
        />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
          {upcycled.map((u, i) => <ProductCard key={u.id} item={u} onOpen={setSelected} index={i} />)}
        </div>
      </Section>

      <Section className="bg-wine-deep text-cream">
        <SectionHeader light eyebrow="Creator studios" title="Meet the makers" intro="Independent creators showcasing their work to ReWear’s user base." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {creators.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.06} className="overflow-hidden rounded-[22px] bg-cream/[0.06] border border-cream/10">
              <img src={c.image} alt="" className="h-44 w-full object-cover" />
              <div className="p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-2xl">{c.name}</h3>
                    <p className="text-sm text-cream/60">{c.city}</p>
                  </div>
                  <span className="text-cream"><Stars rating={c.rating} /></span>
                </div>
                <p className="mt-3 text-cream/80">{c.specialty}</p>
                <div className="mt-4 flex gap-4 text-sm text-cream/60">
                  <span>{c.pieces} pieces</span><span>·</span><span>{c.turnaround}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="commission">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 items-start">
          <div>
            <SectionHeader
              className="mb-6!"
              eyebrow="Send to a creator"
              title="Give your old favourite a second life"
              intro="Choose a creator, then either specify exactly what you want or give them full creative freedom."
            />
            <Reveal className="rw-card p-6 flex gap-4">
              <Users className="shrink-0 text-wine" size={24} />
              <div>
                <p className="font-semibold">Are you a creator?</p>
                <p className="mt-1 text-ink-soft">List your upcycled products, showcase your work and reach ReWear’s user base.</p>
                <Button to="/contact?topic=creator" variant="outline" size="sm" className="mt-4">Become a creator</Button>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.08}><CommissionForm /></Reveal>
        </div>
      </Section>

      <ProductModal item={selected} onClose={() => setSelected(null)} />
    </>
  );
};

export default UpcyclingPage;
