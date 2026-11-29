import { ArrowRight, Compass, Leaf, Target, Users, Coins } from 'lucide-react';
import { BRAND, GROWTH_PATH, IMPACT, TEAM } from '../../data/site';
import { Button, Placeholder, Reveal, Section, SectionHeader } from '../../components/rw/ui';

const IMPACT_ICONS = { Economic: Coins, Social: Users, Environmental: Leaf };

const AboutPage = () => (
  <>
    <section data-slide="" className="relative overflow-hidden">
      <div className="rw-container grid lg:grid-cols-[1.1fr_1fr] gap-12 items-center py-14 sm:py-20">
        <div>
          <span className="rw-eyebrow mb-5">About ReWear</span>
          <h1 className="rw-h1 text-[clamp(2.5rem,5.6vw,4.8rem)]!">The market that connects India’s wardrobes.</h1>
          <p className="rw-lead mt-6 max-w-xl">{BRAND.positioning} ReWear doesn’t own the clothes — it builds the trust that lets them move.</p>
        </div>
        <img src="/images/h-wardrobe.jpg" alt="Clothes on a rail" className="w-full aspect-[4/3] object-cover rounded-[28px]" />
      </div>
    </section>

    <Section className="bg-wine-deep text-cream">
      <div className="grid md:grid-cols-2 gap-6">
        {[
          { icon: Target, label: 'Mission', text: BRAND.mission },
          { icon: Compass, label: 'Vision', text: BRAND.vision },
        ].map((b, i) => (
          <Reveal key={b.label} delay={i * 0.08} className="rounded-[26px] border border-cream/15 p-8 sm:p-10">
            <b.icon className="text-rose" size={28} />
            <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-rose">{b.label}</p>
            <p className="mt-3 font-display text-[clamp(1.6rem,3vw,2.4rem)] leading-snug">“{b.text}”</p>
          </Reveal>
        ))}
      </div>
    </Section>

    <Section>
      <SectionHeader eyebrow="The road ahead" title="From metros to the world" intro="ReWear’s long-term path." />
      <ol className="grid md:grid-cols-3 gap-4 relative">
        {GROWTH_PATH.map((g, i) => (
          <Reveal as="li" key={g.stage} delay={i * 0.1} className={`relative rw-card p-7 ${i === 2 ? 'border-dashed! bg-transparent!' : ''}`}>
            <div className="flex items-center justify-between">
              <span className="font-display text-5xl text-wine/30">{i + 1}</span>
              {i === 2 && <span className="rounded-full bg-gold-soft px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold">Future expansion</span>}
            </div>
            <h3 className="mt-4 font-display text-3xl">{g.stage}</h3>
            <p className="mt-1 text-ink-soft">{g.note}</p>
            {i < 2 && <ArrowRight className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 text-line" size={22} />}
          </Reveal>
        ))}
      </ol>
    </Section>

    <Section className="bg-paper border-y border-line">
      <SectionHeader eyebrow="Why it matters" title="Good for people, pockets and the planet" />
      <div className="grid md:grid-cols-3 gap-4">
        {IMPACT.map((block, i) => {
          const Icon = IMPACT_ICONS[block.title];
          return (
            <Reveal key={block.title} delay={i * 0.08} className="rw-card bg-white! p-7">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-blush text-wine"><Icon size={22} /></div>
              <h3 className="mt-5 font-display text-2xl">{block.title}</h3>
              <ul className="mt-4 space-y-2">
                {block.points.map((p) => <li key={p} className="flex gap-2 text-ink-soft"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-wine" />{p}</li>)}
              </ul>
            </Reveal>
          );
        })}
      </div>
    </Section>

    <Section id="team">
      <SectionHeader
        eyebrow="The team"
        title="The people building the trust layer"
        action={<Placeholder title="Add team member names and photos">Names TBC</Placeholder>}
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {TEAM.map((m, i) => (
          <Reveal key={m.role} delay={i * 0.07} className="rw-card p-7">
            <div className="grid h-20 w-20 place-items-center rounded-full bg-wine font-display text-2xl text-cream">{m.short}</div>
            <p className="mt-5 font-display text-2xl">{m.name}</p>
            <p className="text-sm font-semibold text-wine">{m.role}</p>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {m.focus.map((f) => <li key={f} className="rounded-full bg-cream px-3 py-1 text-sm text-ink-soft">{f}</li>)}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>

    <section data-slide="" className="bg-blush/60">
      <div className="rw-container py-20 text-center">
        <h2 className="rw-h2">Wear It. Share It. Renew It.</h2>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button to="/contact" size="lg">Start the Conversation <ArrowRight size={18} /></Button>
          <Button to="/how-it-works" variant="outline" size="lg">How ReWear works</Button>
        </div>
      </div>
    </section>
  </>
);

export default AboutPage;
