// Options for the Build Your Look styling demo.

export const FITS = [
  { value: 'women', label: 'Womenswear' },
  { value: 'men', label: 'Menswear' },
  { value: 'unisex', label: 'Gender-neutral' },
];

export const AESTHETICS = [
  { value: 'old-money', label: 'Old Money', note: 'Quiet luxury, tailored neutrals' },
  { value: 'streetwear', label: 'Streetwear', note: 'Oversized, sneakers, attitude' },
  { value: 'minimal', label: 'Minimal', note: 'Clean lines, few pieces' },
  { value: 'y2k', label: 'Y2K', note: 'Low-rise, playful, early-2000s' },
  { value: 'formal', label: 'Formal', note: 'Sharp and polished' },
  { value: 'ethnic', label: 'Festive & Ethnic', note: 'Indian traditional wear' },
];

export const OCCASIONS = [
  { value: 'work', label: 'Work' },
  { value: 'day-out', label: 'Day out' },
  { value: 'party', label: 'Party' },
  { value: 'wedding', label: 'Wedding' },
  { value: 'festive', label: 'Festive' },
];

export const MOODS = [
  { value: 'confident', label: 'Confident' },
  { value: 'relaxed', label: 'Relaxed' },
  { value: 'romantic', label: 'Romantic' },
  { value: 'bold', label: 'Bold' },
];

// Items a visitor might already own (Complete-the-Look)
export const OWNED_PRESETS = [
  { id: 'o1', label: 'White sneakers', slot: 'footwear', aesthetic: 'streetwear', occasion: 'day-out', emoji: '👟' },
  { id: 'o2', label: 'Blue jeans', slot: 'bottom', aesthetic: 'streetwear', occasion: 'day-out', emoji: '👖' },
  { id: 'o3', label: 'Navy blazer', slot: 'outerwear', aesthetic: 'old-money', occasion: 'work', emoji: '🧥' },
  { id: 'o4', label: 'Silk saree', slot: 'onepiece', aesthetic: 'ethnic', occasion: 'wedding', emoji: '🥻' },
  { id: 'o5', label: 'Little black dress', slot: 'onepiece', aesthetic: 'formal', occasion: 'party', emoji: '👗' },
  { id: 'o6', label: 'Plain white shirt', slot: 'top', aesthetic: 'minimal', occasion: 'work', emoji: '👔' },
];

// For a visitor's own photo, the demo asks them to confirm what the item is.
export const UPLOAD_TYPES = [
  { slot: 'top', label: 'Top / shirt', aesthetic: 'minimal', occasion: 'day-out' },
  { slot: 'bottom', label: 'Trousers / jeans / skirt', aesthetic: 'streetwear', occasion: 'day-out' },
  { slot: 'onepiece', label: 'Dress / saree / kurta', aesthetic: 'ethnic', occasion: 'festive' },
  { slot: 'outerwear', label: 'Jacket / blazer', aesthetic: 'old-money', occasion: 'work' },
  { slot: 'footwear', label: 'Shoes', aesthetic: 'minimal', occasion: 'day-out' },
];

export const SLOT_LABELS = {
  top: 'Top', bottom: 'Bottom', onepiece: 'Main piece', outerwear: 'Layer',
  footwear: 'Footwear', accessory: 'Accessory', jewellery: 'Jewellery',
};
