import { useMemo, useState } from 'react';
import { ArrowRight, Crown, Handshake, ShieldCheck, Store, UserRound } from 'lucide-react';
import { RENT_CATEGORIES, rentals, PARTNERS } from '../../data/rentals';
import { RENT_STEPS } from '../../data/site';
import { inr, rentalBreakdown } from '../../lib/rewear';
import ProductCard from '../../components/rw/ProductCard';
import ProductModal from '../../components/rw/ProductModal';
import RentalCalculator from '../../components/rw/RentalCalculator';
import { Button, DemoTag, Placeholder, Reveal, Section, SectionHeader } from '../../components/rw/ui';

const EXAMPLE = rentalBreakdown(50000);

const PARTIES = [
  {
    icon: UserRound, title: 'Renter', amount: null,
    body: 'Wears expensive jewellery or occasion wear without buying it outright. Gets the retail value back on safe return.',
  },
  {
    icon: Crown, title: 'ReWear', amount: EXAMPLE.rewear,
    body: 'Verifies, cleans, delivers and inspects every rental through its city warehouses.',
  },
  {
    icon: Handshake, title: 'Partner or owner', amount: EXAMPLE.partner,
    body: 'Earns from idle or seasonal inventory that would otherwise sit in a showroom or a wardrobe.',
  },
];

const RentPage = () => {
  const [category, setCategory] = useState('All');
  const [selected, setSelected] = useState(null);
  const list = useMemo(
    () => rentals.filter((r) => category === 'All' || r.categories.includes(category)),
    [category]
  );

  return (
    <>
      {/* Hero */}
      <section data-slide="" className="relative overflow-hidden bg-wine-deep text-cream">
        <div className="rw-container grid lg:grid-cols-2 gap-10 items-center py-16 sm:py-24">
          <div>
            <span className="rw-eyebrow text-rose! mb-5">Rent on ReWear</span>
            <h1 className="rw-h1 text-[clamp(2.5rem,5.4vw,4.6rem)]!">Wear the heirloom. <span className="italic text-rose">Return the worry.</span></h1>
            <p className="rw-lead text-cream/75! mt-6 max-w-xl">
              Rent high-value jewellery, sarees, traditional and occasion wear — verified by AI, cleaned and checked at a ReWear city warehouse, and backed by refundable collateral.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="#catalogue" variant="light" size="lg">Browse rentals <ArrowRight size={18} /></Button>
              <Button href="#calculator" variant="ghost-light" size="lg">How pricing works</Button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="/images/r-kundan.jpg" alt="Woman wearing kundan jewellery" className="rounded-[26px] object-cover aspect-[4/5] w-full" />
            <img src="/images/r-sherwani.jpg" alt="Man in a brocade sherwani" className="rounded-[26px] object-cover aspect-[4/5] w-full mt-10" />
          </div>
        </div>
      </section>

      {/* Catalogue */}
      <section id="catalogue" className="rw-section rw-on-sand">
        <div className="rw-container">
          <SectionHeader
            eyebrow="Available to rent"
            title="For weddings, festivals and big nights"
            intro="Pieces from example partners Malabar and Manyavar, and from ReWear members renting out their own occasion wear."
            action={<DemoTag>Demo listings</DemoTag>}
          />
          <div className="mb-6 rw-scroll-x pb-1" role="group" aria-label="Rental categories">
            {RENT_CATEGORIES.map((c) => (
              <button key={c} type="button" className="rw-chip" aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
            {list.map((r, i) => <ProductCard key={r.id} item={r} onOpen={setSelected} index={i} />)}
          </div>
        </div>
      </section>

      {/* How it works */}
      <Section className="bg-paper border-y border-line">
        <SectionHeader eyebrow="How renting works" title="Six steps from checkout to refund" />
        <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {RENT_STEPS.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.06} className="rw-card p-6 bg-white!">
              <span className="font-display text-4xl text-wine/35">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-3 font-display text-2xl">{s.title}</h3>
              <p className="mt-2 text-ink-soft">{s.body}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* Calculator */}
      <Section id="calculator" className="rw-on-sand">
        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10 items-start">
          <div className="lg:sticky lg:top-28">
            <SectionHeader
              className="mb-6!"
              eyebrow="Collateral-backed renting"
              title="Pay 130%. Get 100% back."
              intro="You pay 130% of the item’s retail value as refundable collateral. When it comes back safely, the retail value is refunded. The remaining 30% is the rental fee."
            />
            <Reveal className="rw-card p-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">Worked example · ₹50,000 retail value</p>
              <dl className="mt-4 space-y-2 text-[0.98rem]">
                <div className="flex justify-between"><dt>Collateral</dt><dd className="font-semibold tabular-nums">{inr(EXAMPLE.collateral)}</dd></div>
                <div className="flex justify-between text-ok"><dt>Refunded</dt><dd className="font-semibold tabular-nums">{inr(EXAMPLE.refund)}</dd></div>
                <div className="flex justify-between border-t border-line pt-2"><dt className="font-semibold">Rental fee</dt><dd className="font-bold tabular-nums">{inr(EXAMPLE.fee)}</dd></div>
                <div className="flex justify-between text-sm text-ink-soft pl-4"><dt>→ ReWear</dt><dd className="tabular-nums">{inr(EXAMPLE.rewear)}</dd></div>
                <div className="flex justify-between text-sm text-ink-soft pl-4"><dt>→ Partner</dt><dd className="tabular-nums">{inr(EXAMPLE.partner)}</dd></div>
              </dl>
            </Reveal>
          </div>
          <Reveal delay={0.1}><RentalCalculator /></Reveal>
        </div>
      </Section>

      {/* Who benefits */}
      <Section className="bg-blush/60">
        <SectionHeader
          eyebrow="Everyone wins"
          title="One rental, three winners"
          intro="Based on the ₹50,000 example above."
          action={<Placeholder title="Report text says 20%/10% of the rental fee; its worked example uses 20%/10% of retail value. Confirm which is correct.">Split basis TBC</Placeholder>}
        />
        <div className="grid md:grid-cols-3 gap-4">
          {PARTIES.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08} className="rw-card bg-white! p-7">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-blush text-wine"><p.icon size={22} /></div>
              <h3 className="mt-5 font-display text-2xl">{p.title}</h3>
              {p.amount !== null ? (
                <p className="mt-1 text-3xl font-bold text-wine tabular-nums">{inr(p.amount)}</p>
              ) : (
                <p className="mt-1 text-3xl font-bold text-wine tabular-nums">{inr(EXAMPLE.refund)} <span className="text-base font-semibold text-ink-soft">back</span></p>
              )}
              <p className="mt-3 text-ink-soft">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Partners */}
      <Section className="rw-on-sand">
        <SectionHeader
          eyebrow="Rental partners"
          title="Trusted names, plus the wardrobe next door"
          intro="The ReWear business plan names Malabar and Manyavar as example rental partners. Members can also rent out their own occasion wear."
        />
        <div className="grid md:grid-cols-3 gap-4">
          {Object.values(PARTNERS).map((p) => (
            <Reveal key={p.name} className="rw-card p-7">
              <Store className="text-gold" size={26} />
              <h3 className="mt-4 font-display text-3xl">{p.name}</h3>
              <p className="mt-1 text-ink-soft">{p.focus}</p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-muted">Example partner · business plan</p>
            </Reveal>
          ))}
          <Reveal className="rw-card p-7 bg-wine! text-cream border-wine!">
            <ShieldCheck className="text-rose" size={26} />
            <h3 className="mt-4 font-display text-3xl">ReWear members</h3>
            <p className="mt-1 text-cream/75">Rent out your own lehenga, saree or gown. Every rental is verified, cleaned and inspected on return.</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Button to="/sell" variant="light" size="sm">List an item</Button>
              <Button to="/contact?topic=partner" variant="ghost-light" size="sm">Partner with us</Button>
            </div>
          </Reveal>
        </div>
      </Section>

      <ProductModal item={selected} onClose={() => setSelected(null)} />
    </>
  );
};

export default RentPage;
