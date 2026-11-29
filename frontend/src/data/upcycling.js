// Mock creator studios and upcycled pieces. Studio names are fictional.

const img = (name) => `/images/${name}.jpg`;

export const creators = [
  { id: 'c1', name: 'Studio Rafu', city: 'Bengaluru', specialty: 'Visible mending & patchwork', image: img('u-upcycled-jeans'), rating: 4.9, pieces: 46, turnaround: '10–14 days' },
  { id: 'c2', name: 'Kaarigar Lab', city: 'Mumbai', specialty: 'Hand embroidery on reworked shirts', image: img('u-embroidered-shirt'), rating: 4.8, pieces: 38, turnaround: '14–21 days' },
  { id: 'c3', name: 'Second Stitch', city: 'Pune', specialty: 'Patchwork bags from old denim', image: img('u-patch-bag'), rating: 4.9, pieces: 72, turnaround: '7–10 days' },
  { id: 'c4', name: 'Neel Rework', city: 'Chennai', specialty: 'Upcycled denim jackets', image: img('u-patch-jacket'), rating: 4.7, pieces: 29, turnaround: '12–16 days' },
  { id: 'c5', name: 'Paint & Thread', city: 'Delhi NCR', specialty: 'Hand-painted custom jackets', image: img('u-painted-denim'), rating: 4.8, pieces: 33, turnaround: '10–14 days' },
  { id: 'c6', name: 'Loop Atelier', city: 'Hyderabad', specialty: 'Quilting & custom outerwear', image: img('u-quilted'), rating: 4.9, pieces: 24, turnaround: '14–18 days' },
];

export const upcycled = [
  {
    id: 'u01', kind: 'upcycled', name: 'Patchwork Denim Trucker', creatorId: 'c4', image: img('u-patch-jacket'), price: 3200,
    madeFrom: 'Three pairs of pre-loved jeans', fit: 'unisex', slot: 'outerwear',
    tags: ['streetwear', 'y2k', 'day-out', 'bold', 'relaxed'],
  },
  {
    id: 'u02', kind: 'upcycled', name: 'Denim Block Tote', creatorId: 'c3', image: img('u-patch-bag'), price: 1450,
    madeFrom: 'Offcuts from four denim garments', fit: 'unisex', slot: 'accessory',
    tags: ['streetwear', 'minimal', 'day-out', 'relaxed'],
  },
  {
    id: 'u03', kind: 'upcycled', name: 'Hand-Embroidered Linen Shirt', creatorId: 'c2', image: img('u-embroidered-shirt'), price: 2600,
    madeFrom: 'A plain linen shirt, re-dyed and embroidered', fit: 'unisex', slot: 'top',
    tags: ['minimal', 'ethnic', 'day-out', 'festive', 'romantic'],
  },
  {
    id: 'u04', kind: 'upcycled', name: 'Hand-Painted Distressed Jacket', creatorId: 'c5', image: img('u-painted-denim'), price: 3800,
    madeFrom: 'A faded denim jacket from a ReWear seller', fit: 'women', slot: 'outerwear',
    tags: ['y2k', 'streetwear', 'party', 'bold'],
  },
  {
    id: 'u05', kind: 'upcycled', name: 'Visible-Mend Straight Jeans', creatorId: 'c1', image: img('u-upcycled-jeans'), price: 2100,
    madeFrom: 'Worn-through jeans with sashiko-style repairs', fit: 'unisex', slot: 'bottom',
    tags: ['streetwear', 'minimal', 'day-out', 'relaxed'],
  },
  {
    id: 'u06', kind: 'upcycled', name: 'Reworked Quilted Jacket', creatorId: 'c6', image: img('u-quilted'), price: 4200,
    madeFrom: 'An outgrown puffer, re-cut and re-quilted', fit: 'men', slot: 'outerwear',
    tags: ['minimal', 'streetwear', 'day-out', 'confident'],
  },
];

export const getCreator = (id) => creators.find((c) => c.id === id);
