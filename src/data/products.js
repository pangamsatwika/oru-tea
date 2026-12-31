import ctcChaiImg from '../assets/images/product-ctc-chai.jpg';
import gingerTeaImg from '../assets/images/product-ginger-tea.jpg';
import sulaimaniImg from '../assets/images/product-sulaimani.jpg';
import greenTeaImg from '../assets/images/product-green-tea.jpg';
import biscuitsImg from '../assets/images/product-biscuits.jpg';
import samosaImg from '../assets/images/product-samosa.jpg';

export const PRODUCTS = [
  {
    id: 1,
    name: 'Kadai CTC Masala Chai',
    category: 'Signature Tea',
    badge: 'Bestseller',
    price: 45,
    volume: '180 ml',
    rating: 4.9,
    description:
      'Strong Assam & Nilgiri CTC dust simmered with farm-fresh milk, crushed ginger, clove, and cinnamon in a classic fluted glass.',
    image: ctcChaiImg,
    origin: 'Nilgiris, 6,200 ft',
  },
  {
    id: 2,
    name: 'Fresh Inji (Ginger) Chai',
    category: 'Signature Tea',
    badge: 'Hot Favorite',
    price: 50,
    volume: '180 ml',
    rating: 4.8,
    description:
      'Warm pounded hill ginger steeped briskly into rich amber cutting chai for a bright, comforting monsoon-evening finish.',
    image: gingerTeaImg,
    origin: 'Munnar & Wayanad',
  },
  {
    id: 3,
    name: 'Malabar Sulaimani',
    category: 'Black & Green',
    badge: 'Spiced Black',
    price: 60,
    volume: '200 ml',
    rating: 4.8,
    description:
      'Clear ruby-amber spiced black tea brightened with fresh lime, crushed mint leaves, and a hint of palm jaggery.',
    image: sulaimaniImg,
    origin: 'Kozhikode Tradition',
  },
  {
    id: 4,
    name: 'Nilgiri Misty Green',
    category: 'Black & Green',
    badge: 'Single Estate',
    price: 75,
    volume: '220 ml',
    rating: 4.8,
    description:
      'Whole first-flush emerald leaves hand-plucked at dawn for a crisp floral cup with subtle honeyed undertones.',
    image: greenTeaImg,
    origin: 'Coonoor Ridge',
  },
  {
    id: 5,
    name: 'Osmania Butter Biscuits',
    category: 'Kadai Snacks',
    badge: 'Tea Pairing',
    price: 65,
    volume: '6 Pieces',
    rating: 4.9,
    description:
      'Melt-in-the-mouth sweet-and-salty bakery biscuits baked golden with cultured butter — made for dipping into hot chai.',
    image: biscuitsImg,
    origin: 'Baked Fresh Daily',
  },
  {
    id: 6,
    name: 'Crispy Onion Samosa',
    category: 'Kadai Snacks',
    badge: 'Evening Classic',
    price: 80,
    volume: '4 Pieces',
    rating: 4.8,
    description:
      'Flaky golden pastry triangles stuffed with spiced caramelized onions, green chilli, and fresh coriander with mint chutney.',
    image: samosaImg,
    origin: 'Served Piping Hot',
  },
];

export const MENU_HIGHLIGHTS = [
  {
    title: 'Morning Estate Brews',
    subtitle: '6:30 AM – 11:30 AM',
    items: [
      { name: 'Classic Kadai CTC Tea', desc: 'Strong single-estate milk chai', price: '₹45' },
      { name: 'Fresh Inji (Ginger) Chai', desc: 'Hand-pounded hill ginger & milk', price: '₹50' },
      { name: 'Jaggery Karupatti Tea', desc: 'Palm jaggery sweetened country tea', price: '₹60' },
      { name: 'Warm Butter Rusk', desc: 'Twin crisp cardamom tea rusks', price: '₹35' },
    ],
  },
  {
    title: 'Dusk Tea Kadai Specials',
    subtitle: '4:00 PM – 9:30 PM',
    items: [
      { name: 'Nilgiri Misty Green', desc: 'First-flush delicate mountain leaf', price: '₹75' },
      { name: 'Malabar Sulaimani', desc: 'Spiced black tea with lime & mint', price: '₹60' },
      { name: 'Osmania Biscuit Tin', desc: 'Six oven-warm sweet-salt biscuits', price: '₹65' },
      { name: 'Onion Samosa Plate', desc: 'Four crisp samosas with mint dip', price: '₹80' },
    ],
  },
];
