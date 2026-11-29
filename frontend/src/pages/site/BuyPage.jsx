import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Gem, Search, SlidersHorizontal, X } from 'lucide-react';
import { BUY_CATEGORIES, CONDITIONS, products } from '../../data/products';
import { trustScore } from '../../lib/rewear';
import ProductCard from '../../components/rw/ProductCard';
import ProductModal from '../../components/rw/ProductModal';
import { DemoTag, Reveal, Section, SectionHeader } from '../../components/rw/ui';

const SORTS = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'trust', label: 'Highest Trust Score' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'saving', label: 'Biggest saving vs MRP' },
];

const PRICE_CAPS = [
  { value: 0, label: 'Any price' },
  { value: 1000, label: 'Under ₹1,000' },
  { value: 2500, label: 'Under ₹2,500' },
  { value: 5000, label: 'Under ₹5,000' },
  { value: 10000, label: 'Under ₹10,000' },
];

const saving = (p) => (p.mrp && !p.limited ? 1 - p.price / p.mrp : -1);

const BuyPage = () => {
  const [params, setParams] = useSearchParams();
  const category = params.get('category') || 'All';
  const query = params.get('q') || '';
  const [condition, setCondition] = useState('All');
  const [cap, setCap] = useState(0);
  const [sort, setSort] = useState('recommended');
  const [selected, setSelected] = useState(null);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const setParam = (key, value, emptyValue) => {
    const next = new URLSearchParams(params);
    if (!value || value === emptyValue) next.delete(key); else next.set(key, value);
    setParams(next, { replace: true });
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((p) => {
      if (category !== 'All' && !p.categories.includes(category)) return false;
      if (condition !== 'All' && p.condition !== condition) return false;
      if (cap && p.price > cap) return false;
      if (q) {
        const hay = `${p.name} ${p.brand} ${p.categories.join(' ')} ${p.tags.join(' ')} ${p.seller.city}`.toLowerCase();
        if (!q.split(/\s+/).every((w) => hay.includes(w))) return false;
      }
      return true;
    });
    const sorted = [...list];
    if (sort === 'trust') sorted.sort((a, b) => trustScore(b.trust) - trustScore(a.trust));
    if (sort === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    if (sort === 'saving') sorted.sort((a, b) => saving(b) - saving(a));
    return sorted;
  }, [category, condition, cap, query, sort]);

  const activeFilters = (category !== 'All') + (condition !== 'All') + (cap > 0) + (query ? 1 : 0);
  const clearAll = () => { setParams({}, { replace: true }); setCondition('All'); setCap(0); };
  const limitedItems = products.filter((p) => p.limited);
  const showLimitedBand = category === 'All' && !query && condition === 'All' && !cap;

  return (
    <>
      <section className="border-b border-line bg-paper">
        <div className="rw-container pt-12 pb-8 sm:pt-16">
          <span className="rw-eyebrow mb-4">Buy pre-loved</span>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h1 className="rw-h2 max-w-2xl">Every piece verified. Every price market-checked.</h1>
            <p className="text-ink-soft max-w-md">Browse AI-authenticated fashion from sellers across India. Tap any item to see its Trust Score and pricing research. <DemoTag className="ml-1">Demo listings</DemoTag></p>
          </div>

          {/* Search + controls */}
          <div className="mt-8 flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
              <input
                type="search"
                value={query}
                onChange={(e) => setParam('q', e.target.value, '')}
                placeholder="Search brands, items or styles — try “Levi's”, “saree”, “streetwear”"
                className="rw-input pl-11! py-3.5! rounded-full!"
                aria-label="Search products"
              />
            </div>
            <div className="flex gap-3">
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="rw-input rounded-full! md:w-60" aria-label="Sort by">
                {SORTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
              </select>
              <button type="button" onClick={() => setFiltersOpen((o) => !o)} className="rw-btn rw-btn-outline shrink-0" aria-expanded={filtersOpen}>
                <SlidersHorizontal size={17} /> Filters
              </button>
            </div>
          </div>

          {filtersOpen && (
            <div className="mt-4 grid sm:grid-cols-2 gap-4 rounded-2xl border border-line bg-white p-4">
              <label>
                <span className="rw-label">Condition (AI graded)</span>
                <select value={condition} onChange={(e) => setCondition(e.target.value)} className="rw-input">
                  {['All', ...CONDITIONS].map((c) => <option key={c} value={c}>{c === 'All' ? 'Any condition' : c}</option>)}
                </select>
              </label>
              <label>
                <span className="rw-label">Price</span>
                <select value={cap} onChange={(e) => setCap(Number(e.target.value))} className="rw-input">
                  {PRICE_CAPS.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
                </select>
              </label>
            </div>
          )}

          <div className="mt-5 rw-scroll-x pb-1" role="group" aria-label="Categories">
            {BUY_CATEGORIES.map((c) => (
              <button key={c} type="button" className="rw-chip" aria-pressed={category === c} onClick={() => setParam('category', c, 'All')}>
                {c === 'Limited Edition' && <Gem size={14} />} {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="rw-section pt-10!">
        <div className="rw-container">
          <div className="mb-6 flex items-center justify-between gap-4">
            <p className="text-ink-soft"><strong className="text-ink">{results.length}</strong> {results.length === 1 ? 'item' : 'items'}</p>
            {activeFilters > 0 && (
              <button type="button" onClick={clearAll} className="inline-flex items-center gap-1.5 text-sm font-semibold text-wine hover:underline">
                <X size={15} /> Clear filters
              </button>
            )}
          </div>

          {results.length === 0 ? (
            <div className="rw-card p-12 text-center">
              <p className="font-display text-3xl">Nothing matches — yet.</p>
              <p className="mt-2 text-ink-soft">Try a different search or clear your filters.</p>
              <button type="button" onClick={clearAll} className="rw-btn rw-btn-primary mt-6">Clear filters</button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
              {results.map((p, i) => <ProductCard key={p.id} item={p} onOpen={setSelected} index={i} />)}
            </div>
          )}
        </div>
      </section>

      {showLimitedBand && (
        <Section id="limited" className="bg-ink text-cream">
          <SectionHeader
            light
            eyebrow="Limited Edition"
            title="Rare pieces, verified twice"
            intro="Collectible items get the standard quality checks plus extra rarity and originality checks, and AI market-price research. They can sell above original MRP — but always below the price of a new first-hand piece."
          />
          <div className="grid grid-cols-2 lg:grid-cols-[1fr_1fr_1.1fr] gap-4 sm:gap-5 items-stretch text-ink">
            {limitedItems.map((p, i) => <ProductCard key={p.id} item={p} onOpen={setSelected} index={i} />)}
            <Reveal className="col-span-2 lg:col-span-1 rounded-[22px] border border-cream/15 p-7 flex flex-col justify-center text-cream">
              <h3 className="font-display text-2xl">Limited Edition checks</h3>
              <ul className="mt-5 space-y-3 text-cream/85">
                {['Standard authentication & condition grading', 'Rarity verification', 'Originality verification', 'AI market-price research'].map((c) => (
                  <li key={c} className="flex gap-3"><Gem size={18} className="text-gold shrink-0 mt-0.5" /> {c}</li>
                ))}
              </ul>
              <div className="mt-6 rounded-2xl bg-cream/10 p-4 text-sm">
                <span className="text-cream/60">Pricing rule</span>
                <p className="mt-1 font-semibold">Original MRP &lt; ReWear price &lt; new first-hand price</p>
              </div>
            </Reveal>
          </div>
        </Section>
      )}

      <ProductModal item={selected} onClose={() => setSelected(null)} />
    </>
  );
};

export default BuyPage;
