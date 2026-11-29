// Pure business logic for the ReWear demo site. Keep UI out of this file.

export const inr = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`;

// AI Trust Score weights (from the ReWear business report)
export const TRUST_WEIGHTS = { authenticity: 0.4, condition: 0.3, priceFairness: 0.3 };

// Rounds down so the report example (96 / 92 / 95) reads 94, not 95.
export const trustScore = ({ authenticity, condition, priceFairness }) =>
  Math.floor(
    authenticity * TRUST_WEIGHTS.authenticity +
    condition * TRUST_WEIGHTS.condition +
    priceFairness * TRUST_WEIGHTS.priceFairness
  );

// Rental model: renter pays 130% of retail value as collateral; retail value is
// refunded on safe return; the remaining 30% is the rental fee.
// Split follows the report's worked example (₹50,000 → ₹10,000 ReWear / ₹5,000 partner).
export const RENTAL = { collateral: 1.3, fee: 0.3, rewearShare: 0.2, partnerShare: 0.1 };

export const rentalBreakdown = (retailValue) => ({
  retailValue,
  collateral: retailValue * RENTAL.collateral,
  refund: retailValue,
  fee: retailValue * RENTAL.fee,
  rewear: retailValue * RENTAL.rewearShare,
  partner: retailValue * RENTAL.partnerShare,
});

// Demo market-value model used by the seller flow.
const CONDITION_FACTOR = { 'Like New': 0.55, Excellent: 0.48, 'Very Good': 0.42, Good: 0.34 };

export const estimateMarketValue = ({ mrp, condition, yearsOld }) => {
  const age = Math.max(0, 1 - Math.min(yearsOld, 5) * 0.06);
  const raw = mrp * (CONDITION_FACTOR[condition] ?? 0.4) * age;
  return Math.max(100, Math.round(raw / 50) * 50);
};

// Price fairness is high when the asking price sits comfortably below verified market value.
export const priceFairnessFor = (price, marketValue) => {
  const ratio = price / marketValue;
  if (ratio > 1) return null;
  return Math.min(99, Math.round(88 + (1 - ratio) * 60));
};

export const roundDown50 = (n) => Math.floor(n / 50) * 50;

// ─── Outfit builder (Build Your Look) ───────────────────────────────────────
const fitMatches = (itemFit, fit) => fit === 'unisex' || itemFit === 'unisex' || itemFit === fit;

const scoreItem = (item, { aesthetic, occasion, mood }) => {
  let s = 0;
  if (item.tags.includes(aesthetic)) s += 4;
  if (occasion && item.tags.includes(occasion)) s += 3;
  if (mood && item.tags.includes(mood)) s += 1;
  return s;
};

const bestForSlot = (pool, slot, prefs, fit, shuffle, used) => {
  const ranked = pool
    .filter((i) => i.slot === slot && fitMatches(i.fit, fit) && !used.has(i.id))
    .map((i) => ({ item: i, score: scoreItem(i, prefs) }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score);
  if (!ranked.length) return null;
  // Shuffle picks among items within 1 point of the best, so results vary but stay relevant.
  const top = ranked.filter((r) => r.score >= ranked[0].score - 1);
  return top[shuffle % top.length];
};

const ETHNIC = new Set(['ethnic']);
const CEREMONIAL = new Set(['wedding', 'festive']);

/**
 * Builds an outfit from inventory.
 * prefs: { fit: 'women'|'men'|'unisex', aesthetic, occasion, mood }
 * exclude: slots already covered (Complete-the-Look)
 */
export const buildLook = (inventory, prefs, { exclude = [], shuffle = 0 } = {}) => {
  const { fit } = prefs;
  const ceremonial = ETHNIC.has(prefs.aesthetic) || CEREMONIAL.has(prefs.occasion);
  const used = new Set();

  const fill = (slots) => {
    const picks = [];
    slots.forEach((slot, idx) => {
      if (exclude.includes(slot)) return;
      const r = bestForSlot(inventory, slot, prefs, fit, shuffle + idx, used);
      if (r) { used.add(r.item.id); picks.push(r); }
    });
    return picks;
  };

  let candidates;
  if (ceremonial) {
    const accent = fit === 'men' ? 'accessory' : 'jewellery';
    candidates = [fill(['onepiece', 'footwear', accent, fit === 'men' ? 'jewellery' : 'accessory'])];
  } else {
    used.clear();
    const separates = fill(['top', 'bottom', 'outerwear', 'footwear', 'accessory']);
    used.clear();
    const onepiece = exclude.some((s) => ['top', 'bottom'].includes(s))
      ? []
      : fill(['onepiece', 'outerwear', 'footwear', 'accessory']);
    candidates = [separates, onepiece];
  }

  const avg = (picks) => (picks.length ? picks.reduce((s, r) => s + r.score, 0) / picks.length : 0);
  const coreOk = (picks) =>
    exclude.length > 0 ||
    picks.some((r) => r.item.slot === 'onepiece') ||
    (picks.some((r) => r.item.slot === 'top') && picks.some((r) => r.item.slot === 'bottom'));

  const best = candidates
    .filter((c) => c.length && coreOk(c))
    .sort((a, b) => avg(b) - avg(a) || b.length - a.length)[0] || candidates[0] || [];

  // Drop weak outerwear/accessories so the look stays coherent
  const items = best.filter((r) => r.score >= 3 || ['top', 'bottom', 'onepiece'].includes(r.item.slot));
  const match = items.length ? Math.min(98, Math.round(72 + avg(items) * 3.2)) : 0;
  return { items: items.map((r) => r.item), match };
};
