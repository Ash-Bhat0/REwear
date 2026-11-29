import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { rentalBreakdown } from '../lib/rewear';

// Demo bag for the ReWear presentation site. Pre-loved items are one-of-a-kind,
// so each item can only be in the bag once.
const CartContext = createContext(null);
const STORAGE_KEY = 'rewear_demo_bag';

const load = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const CartProvider = ({ children }) => {
  const [lines, setLines] = useState(load);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(lines)); } catch { /* storage unavailable */ }
  }, [lines]);

  const toLine = (item, extra = {}) => ({
    id: item.id,
    kind: item.kind,
    name: item.name,
    brand: item.brand ?? item.creator ?? '',
    image: item.image,
    price: item.price ?? null,
    retailValue: item.retailValue ?? null,
    ...extra,
  });

  const add = useCallback((item, extra = {}) => {
    if (lines.some((l) => l.id === item.id)) {
      toast('Already in your bag', { icon: '👜' });
      return;
    }
    setLines((prev) => [...prev, toLine(item, extra)]);
    toast.success(item.kind === 'rent' ? 'Rental added to your bag' : 'Added to your bag');
  }, [lines]);

  const addMany = useCallback((items) => {
    const fresh = items.filter((i) => !lines.some((l) => l.id === i.id));
    if (!fresh.length) {
      toast('This look is already in your bag', { icon: '👜' });
      return;
    }
    setLines((prev) => [...prev, ...fresh.map((i) => toLine(i))]);
    toast.success(`${fresh.length} piece${fresh.length > 1 ? 's' : ''} added to your bag`);
  }, [lines]);

  const remove = useCallback((id) => setLines((prev) => prev.filter((l) => l.id !== id)), []);
  const clear = useCallback(() => setLines([]), []);
  const has = useCallback((id) => lines.some((l) => l.id === id), [lines]);

  const totals = useMemo(() => {
    const purchases = lines.filter((l) => l.kind !== 'rent').reduce((s, l) => s + l.price, 0);
    const rentals = lines.filter((l) => l.kind === 'rent').map((l) => rentalBreakdown(l.retailValue));
    const collateral = rentals.reduce((s, r) => s + r.collateral, 0);
    const refundable = rentals.reduce((s, r) => s + r.refund, 0);
    const rentalFees = rentals.reduce((s, r) => s + r.fee, 0);
    return { purchases, collateral, refundable, rentalFees, dueToday: purchases + collateral };
  }, [lines]);

  const value = useMemo(
    () => ({ lines, add, addMany, remove, clear, has, totals, count: lines.length, open, setOpen }),
    [lines, add, addMany, remove, clear, has, totals, open]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => useContext(CartContext);
