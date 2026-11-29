// Brand copy and structured content for the ReWear demo site.
// Source of truth: the ReWear business brief. Don't add figures or claims here
// without checking with the team.

export const BRAND = {
  name: 'ReWear',
  tagline: 'Wear It. Share It. Renew It.',
  promise: 'A smarter way to buy, rent, resell and renew fashion.',
  positioning: 'A peer-to-peer resale and rental platform for pre-loved fashion, verified by AI authentication.',
  coreMessage:
    "Every wardrobe in India has clothes it will never wear again — and a drawer somewhere else that's missing exactly that piece. ReWear is the market that connects the two.",
  mission: 'To make affordable, trusted and sustainable fashion accessible across every part of India.',
  vision: 'To build ReWear into a globally recognised fashion marketplace.',
};

export const NAV_LINKS = [
  { label: 'Buy', to: '/buy' },
  { label: 'Rent', to: '/rent' },
  { label: 'Sell', to: '/sell' },
  { label: 'Build Your Look', to: '/build-your-look' },
  { label: 'Upcycling', to: '/upcycling' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'About', to: '/about' },
];

export const LINEAR_FLOW = ['Produce', 'Buy', 'Wear', 'Discard'];
export const CIRCULAR_FLOW = ['Buy', 'Wear', 'Resell', 'Rent', 'Reuse', 'Upcycle'];

export const PILLARS = [
  { key: 'ai', title: 'AI Verified', body: 'Every listing is checked for authenticity — stitching, logos, tags and hardware — before it goes live.' },
  { key: 'price', title: 'Market-Checked Pricing', body: 'AI compares each item with its current market value. Above-market listings are blocked.' },
  { key: 'qc', title: 'Quality Controlled', body: 'Items pass through a ReWear city warehouse for condition checks, cleaning, pressing and packaging.' },
  { key: 'returns', title: '7-Day Returns', body: "If an item doesn't match its AI-verified description, return it within 7 days." },
  { key: 'circular', title: 'Circular Fashion', body: 'Buy, rent, resell and upcycle — so every garment lives more than one life.' },
];

export const AI_PIPELINE = [
  { title: 'Seller Upload', body: 'Photos, brand and item details' },
  { title: 'AI Authentication', body: 'Stitching, logos, tags, hardware vs brand reference data' },
  { title: 'Condition Grading', body: 'Wear, fading, defects and fabric condition' },
  { title: 'Market Price Check', body: 'Finds the original and its current market value' },
  { title: 'AI Trust Score', body: 'One buyer-facing score out of 100' },
  { title: 'Approved Listing', body: 'Goes live with its verification report' },
  { title: 'Buyer', body: 'Buys with confidence and 7-day protection' },
];

export const AI_SYSTEMS = [
  {
    key: 'auth',
    title: 'Authentication & Condition Grading',
    body: 'Computer vision compares seller photos against brand reference data to confirm the item is genuine and grade its condition.',
    points: ['Stitching', 'Logos', 'Tags & labels', 'Hardware', 'Brand reference data', 'Condition'],
  },
  {
    key: 'style',
    title: 'Styling Engine',
    body: 'Turns a mood or a trend into a complete outfit from ReWear inventory — or completes a look around something you already own.',
    points: ['Trend-to-Outfit', 'Complete-the-Look'],
  },
  {
    key: 'price',
    title: 'Market-Price Enforcement',
    body: 'Identifies the original product, researches its current market price and stops listings priced above it.',
    points: ['Finds the original product', 'Checks current market price', 'Blocks above-market listings', 'Shows pricing research to buyers'],
  },
];

export const AUTH_CHECKS = ['Stitching', 'Logo', 'Tags & labels', 'Hardware', 'Brand reference match'];

export const WAREHOUSE_STEPS = [
  { title: 'Intake', body: 'The item arrives from the seller and is logged against its listing.' },
  { title: 'Condition check', body: 'Inspectors confirm the item matches its AI-verified grade and description.' },
  { title: 'Cleaning', body: 'Garment-appropriate cleaning so every piece arrives fresh.' },
  { title: 'Ironing / pressing', body: 'Steamed or pressed to look its best on arrival.' },
  { title: 'Packaging', body: 'Packed with care in ReWear packaging.' },
  { title: 'Dispatch', body: 'Shipped from the city warehouse to the buyer or renter.' },
  { title: 'Return handling', body: 'Returns and rentals are inspected before refunds and relisting.' },
];

export const RENT_STEPS = [
  { title: 'Choose your piece', body: 'Browse verified jewellery, sarees and occasion wear.' },
  { title: 'Pay refundable collateral', body: '130% of the retail value is held as collateral.' },
  { title: 'Delivered ready to wear', body: 'Checked, cleaned and pressed at a ReWear city warehouse.' },
  { title: 'Wear it to your occasion', body: 'Look the part without buying outright.' },
  { title: 'Return & inspection', body: 'The warehouse inspects the item on return.' },
  { title: 'Refund', body: 'On safe return, the retail value is refunded. The rest is the rental fee.' },
];

export const UPCYCLE_STEPS = [
  { title: 'Send your garment', body: 'Pick an old piece you no longer wear.' },
  { title: 'Choose a creator', body: 'Browse creator studios and their past work.' },
  { title: 'Set the brief', body: 'Give specific requirements — or full creative freedom.' },
  { title: 'Creator redesigns it', body: 'Your piece is reworked into something new.' },
  { title: 'Delivered back to you', body: 'Or listed for sale on ReWear, if you prefer.' },
];

export const RETURNS = {
  window: 7,
  headline: '7-day returns, backed by AI verification',
  body: "Every listing carries an AI-verified description. If what arrives doesn't match it, you can return it within 7 days.",
  covers: [
    'Item differs from its AI-verified condition grade',
    'Authenticity concerns about a verified item',
    "Details that don't match the listing (size, colour, defects)",
  ],
};

export const SELL_STEPS = [
  'Upload item', 'Brand & details', 'Photos', 'AI authentication', 'Condition grading', 'Market-price check', 'Your price', 'Listing approval',
];

export const IMPACT = [
  { title: 'Economic', points: ['Formalises informal resale', 'Creates income for sellers', 'Creates income for rental partners', 'Generates recorded transactions'] },
  { title: 'Social', points: ['Warehouse jobs in every city', 'Seller income from idle wardrobes', 'A marketplace for independent creators'] },
  { title: 'Environmental', points: ['Circular fashion by default', 'Reuse, resale and rental', 'Upcycling', 'Diverting textiles from waste'] },
];

export const GROWTH_PATH = [
  { stage: 'Metro cities', note: 'Where ReWear starts' },
  { stage: 'Tier 2 & 3 cities', note: 'Taking trusted resale further' },
  { stage: 'International markets', note: 'Future expansion' },
];

// Names are placeholders until the team confirms them.
export const TEAM = [
  { role: 'Chief Executive Officer', short: 'CEO', name: '[Name]', focus: ['Strategy', 'Fundraising', 'Partnerships'] },
  { role: 'Chief Technology Officer', short: 'CTO', name: '[Name]', focus: ['AI authentication', 'Styling recommendations', 'Market-price enforcement'] },
  { role: 'Head of Operations', short: 'Ops', name: '[Name]', focus: ['Warehouses', 'Quality control', 'Logistics'] },
  { role: 'Head of Trust & Safety', short: 'T&S', name: '[Name]', focus: ['Authentication standards', 'Disputes', '7-day returns'] },
];

export const CONTACT_TOPICS = [
  { value: 'general', label: 'General enquiry' },
  { value: 'seller', label: 'Selling on ReWear' },
  { value: 'creator', label: 'Becoming a creator' },
  { value: 'partner', label: 'Rental partnership' },
  { value: 'press', label: 'Press & media' },
];

export const DISCLAIMER =
  'ReWear is an academic business concept created for a Business Communication presentation. Listings, prices, sellers, creators and AI results on this site are illustrative demo data. Malabar and Manyavar are shown as example rental partners from the ReWear business plan; no affiliation or endorsement is implied. Brand names identify mock listings only.';
