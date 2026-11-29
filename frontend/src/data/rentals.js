// Mock "Rent" inventory. Malabar and Manyavar appear because the ReWear business report
// names them as example rental partners — no real partnership or endorsement is implied.
// Items can also be listed for rent by individual ReWear members.

const img = (name) => `/images/${name}.jpg`;

export const RENT_CATEGORIES = ['All', 'Jewellery', 'Sarees', 'Traditional Wear', 'Occasion Wear'];

export const PARTNERS = {
  malabar: { name: 'Malabar', type: 'partner', focus: 'Gold & diamond jewellery' },
  manyavar: { name: 'Manyavar', type: 'partner', focus: "Men's traditional & wedding wear" },
};

export const rentals = [
  {
    id: 'r01', kind: 'rent', name: 'Kundan Bridal Necklace Set', brand: 'Malabar', partner: 'malabar', image: img('r-kundan'),
    categories: ['Jewellery', 'Occasion Wear'], fit: 'women', slot: 'jewellery', retailValue: 165000,
    trust: { authenticity: 98, condition: 96, priceFairness: 95 },
    tags: ['ethnic', 'wedding', 'festive', 'bold', 'romantic'],
    description: 'Layered kundan necklace with matching earrings. Hallmark and certificate checked at every return.',
  },
  {
    id: 'r02', kind: 'rent', name: 'Temple Gold Jhumkas', brand: 'Malabar', partner: 'malabar', image: img('r-temple-jewellery'),
    categories: ['Jewellery'], fit: 'women', slot: 'jewellery', retailValue: 110000,
    trust: { authenticity: 98, condition: 95, priceFairness: 96 },
    tags: ['ethnic', 'wedding', 'festive', 'romantic'],
    description: 'Hand-finished temple jhumkas in 22K gold.',
  },
  {
    id: 'r03', kind: 'rent', name: 'Kundan Maang Tikka', brand: 'Malabar', partner: 'malabar', image: img('r-maang-tikka'),
    categories: ['Jewellery'], fit: 'women', slot: 'jewellery', retailValue: 38000,
    trust: { authenticity: 97, condition: 97, priceFairness: 95 },
    tags: ['ethnic', 'wedding', 'festive', 'romantic'],
    description: 'Kundan and pearl maang tikka. Pairs with bridal or festive sets.',
  },
  {
    id: 'r04', kind: 'rent', name: 'Diamond Cushion Pendant', brand: 'Malabar', partner: 'malabar', image: img('r-diamond'),
    categories: ['Jewellery', 'Occasion Wear'], fit: 'women', slot: 'jewellery', retailValue: 95000,
    trust: { authenticity: 99, condition: 97, priceFairness: 95 },
    tags: ['formal', 'old-money', 'party', 'wedding', 'confident'],
    description: 'Cushion-cut diamond halo pendant on a white-gold chain.',
  },
  {
    id: 'r05', kind: 'rent', name: 'Gold Bangle Set (6 pcs)', brand: 'Malabar', partner: 'malabar', image: img('r-bangles'),
    categories: ['Jewellery'], fit: 'women', slot: 'jewellery', retailValue: 180000,
    trust: { authenticity: 98, condition: 94, priceFairness: 96 },
    tags: ['ethnic', 'wedding', 'festive', 'bold'],
    description: 'Six textured 22K gold bangles. Weighed and inspected on dispatch and return.',
  },
  {
    id: 'r06', kind: 'rent', name: 'Floral Brocade Sherwani', brand: 'Manyavar', partner: 'manyavar', image: img('r-sherwani'),
    categories: ['Traditional Wear', 'Occasion Wear'], fit: 'men', slot: 'onepiece', retailValue: 42000,
    trust: { authenticity: 97, condition: 95, priceFairness: 95 },
    tags: ['ethnic', 'wedding', 'festive', 'romantic', 'confident'],
    description: 'Pastel brocade sherwani with churidar. Steam-pressed before every rental.',
  },
  {
    id: 'r07', kind: 'rent', name: "Groom's Embroidered Sherwani Set", brand: 'Manyavar', partner: 'manyavar', image: img('r-groom'),
    categories: ['Traditional Wear', 'Occasion Wear'], fit: 'men', slot: 'onepiece', retailValue: 58000,
    trust: { authenticity: 97, condition: 94, priceFairness: 96 },
    tags: ['ethnic', 'wedding', 'bold', 'confident'],
    description: 'Ivory sherwani with red embroidered accents, stole and safa included.',
  },
  {
    id: 'r08', kind: 'rent', name: 'Hand-Embroidered Bridal Lehenga', brand: 'Anita Dongre', owner: { name: 'Ritika S.', city: 'Mumbai' }, image: img('r-lehenga'),
    categories: ['Traditional Wear', 'Occasion Wear'], fit: 'women', slot: 'onepiece', retailValue: 140000,
    trust: { authenticity: 96, condition: 94, priceFairness: 95 },
    tags: ['ethnic', 'wedding', 'bold', 'romantic'],
    description: 'Red zardozi lehenga with dupatta. Worn once; professionally cleaned after every rental.',
  },
  {
    id: 'r09', kind: 'rent', name: 'Kanjivaram Silk Saree', brand: 'Nalli', owner: { name: 'Gayathri V.', city: 'Chennai' }, image: img('r-silk-saree'),
    categories: ['Sarees', 'Traditional Wear'], fit: 'women', slot: 'onepiece', retailValue: 48000,
    trust: { authenticity: 97, condition: 95, priceFairness: 96 },
    tags: ['ethnic', 'wedding', 'festive', 'romantic'],
    description: 'Pure silk Kanjivaram with zari border. Silk mark verified.',
  },
  {
    id: 'r10', kind: 'rent', name: 'Tulle Evening Gown', brand: 'Gauri & Nainika', owner: { name: 'Aisha K.', city: 'Delhi NCR' }, image: img('r-gown'),
    categories: ['Occasion Wear'], fit: 'women', slot: 'onepiece', retailValue: 65000,
    trust: { authenticity: 95, condition: 94, priceFairness: 95 },
    tags: ['formal', 'party', 'wedding', 'romantic', 'bold'],
    description: 'Wine tulle gown with appliqué florals. Ideal for receptions and cocktails.',
  },
];

export const getRental = (id) => rentals.find((r) => r.id === id);

export const lenderLabel = (item) =>
  item.partner ? `${PARTNERS[item.partner].name} · Example partner` : `ReWear member · ${item.owner.city}`;
