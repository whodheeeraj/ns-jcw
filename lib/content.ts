export const site = {
  name: 'Nihon Sharyou Senjouki',
  shortName: 'JCW',
  tagline: "Japan's first vehicle washing machine maker",
  phone: '+91-124-4215350',
  phoneHref: 'tel:+911244215350',
  email: 'jcw-india@ns-jcw.co.jp',
  site: 'https://ns-jcw.com',
};

export const nav = [
  { label: 'Products', href: '#products' },
  { label: 'Reels', href: '#reels' },
  { label: 'Story', href: '#story' },
  { label: 'India', href: '#india' },
  { label: 'Sustainability', href: '#sustainability' },
];

export const stats = [
  { value: '1947', label: 'Year founded, Tokyo' },
  { value: '12', label: 'Markets covered' },
  { value: '90+', label: 'Facilities served' },
  { value: '54+', label: 'Strategic partnerships' },
];

export const marquee = [
  'SHINKANSEN',
  'MONORAIL',
  'SUBWAY',
  'BT-58',
  'BS-18A',
  'BS-28C',
  'BS-238T',
  'AST-1',
  'AST-2',
  'BIG CYCLONE',
  'TORNADO',
  'WASH MIST',
  'NSW-5',
  'MADE IN JCW',
];

export type Product = {
  id: string;
  index: string;
  name: string;
  blurb: string;
  models: string[];
  accent: 'navy' | 'red' | 'orange' | 'green' | 'water' | 'lime';
  icon: 'train' | 'bus' | 'parts' | 'car' | 'water' | 'catalog';
};

export const products: Product[] = [
  {
    id: 'trains',
    index: '01',
    name: 'Trains',
    blurb:
      'Shinkansen, monorail, subway and plant systems. Movable and stationary gantries built to clean a full consist, car by car.',
    models: ['Shinkansen', 'Monorail', 'Subway', 'At plants', 'Movable', 'Stationary'],
    accent: 'navy',
    icon: 'train',
  },
  {
    id: 'truck-bus',
    index: '02',
    name: 'Truck & Bus',
    blurb:
      'Drive-through washers for depots and fleets. Brushes, water and chemistry tuned to the vehicle, not the other way round.',
    models: ['BT-58T・TN', 'BT-58', 'BS-18A', 'BS-18C', 'BT-18D', 'BS-28C', 'BS-238T'],
    accent: 'red',
    icon: 'bus',
  },
  {
    id: 'parts',
    index: '03',
    name: 'Parts washing',
    blurb:
      'Industrial cleaning for components and undercarriages, where the dirt is bonded and the tolerance is tight.',
    models: ['Big Cyclone', 'Big Cyclone α', 'Tornado'],
    accent: 'orange',
    icon: 'parts',
  },
  {
    id: 'taxi-car',
    index: '04',
    name: 'Taxi & Car',
    blurb:
      'Compact systems for taxi fleets and car washes. Fast cycle times without the swirl marks that cost a resale.',
    models: ['AST-1', 'AST-2', 'Macs-Reed'],
    accent: 'green',
    icon: 'car',
  },
  {
    id: 'water',
    index: '05',
    name: 'Water system',
    blurb:
      'Treatment and recycling that cuts water use per wash — the part of the machine most depots underestimate.',
    models: ['Wash Mist', 'NSW-5'],
    accent: 'water',
    icon: 'water',
  },
  {
    id: 'catalog',
    index: '06',
    name: 'Electronic catalog',
    blurb:
      'Specifications, dimensions, utilities and site requirements for every machine, in one place.',
    models: ['Full range', 'Spec sheets'],
    accent: 'lime',
    icon: 'catalog',
  },
];

export const industries = [
  { name: 'Railways', note: 'High-speed and long-distance operators' },
  { name: 'Metro & monorail', note: 'Urban transit depots' },
  { name: 'Bus depots', note: 'Municipal and private fleets' },
  { name: 'Truck fleets', note: 'Logistics and distribution' },
  { name: 'Taxi companies', note: 'High-mileage city fleets' },
  { name: 'Component makers', note: 'Industrial parts cleaning' },
];

export const timeline = [
  {
    year: '1947',
    title: 'Founded in Tokyo',
    body: 'Nihon Sharyou Senjouki begins building washing equipment in Edogawa-ku.',
  },
  {
    year: 'First in Japan',
    title: 'The first car wash machine',
    body: "Designed, manufactured and sold in-house — the start of a category, not a product line.",
  },
  {
    year: '2016',
    title: 'All-weather pioneer',
    body: 'Recognised internationally for all-weather vehicle washing, including work for Taiwan High Speed Rail.',
  },
  {
    year: '2023',
    title: 'The Worldfolio',
    body: 'JCW profiled as a trailblazer in Japanese vehicle washing technology.',
  },
  {
    year: 'Today',
    title: 'Tokyo to Gurugram',
    body: 'Serving customers across 12 markets, with an India team on the ground in Sector 47.',
  },
];

export const sustainability = [
  {
    title: 'Environment',
    body: 'Renewable energy, less waste and eco-friendly solutions across the business.',
  },
  {
    title: 'Energy efficiency',
    body: 'Washing equipment designed to use less energy and lower carbon emissions per vehicle.',
  },
  {
    title: 'Clean manufacturing',
    body: 'Sustainable materials and clean production techniques, with fewer emissions per machine.',
  },
];

export type Reel = {
  slug: string;
  file: string;
  title: string;
  kicker: string;
  summary: string;
  meta: string;
  tags: string[];
  accent: string;
  poster?: string;
};

export const reels: Reel[] = [
  {
    slug: 'spotless-300',
    file: 'spotless-300.html',
    title: 'Spotless at 300 km/h',
    kicker: 'Story promo',
    summary:
      'A vertical story built around one question: how does a bullet train get washed? Dust, grime, weather, then car by car.',
    meta: 'WebGL · 9:16',
    tags: ['Story', 'Sound off friendly', 'Shorts / Reels'],
    accent: '#8DBBD4',
    poster: '/img/reels/spotless-300.png',
  },
  {
    slug: '40s-3d-promo',
    file: '40s-3d-promo.html',
    title: 'Made in JCW',
    kicker: '40-second 3D promo',
    summary:
      'A sound-on brand film that walks through the machines in 3D, cut for a full-screen feed.',
    meta: 'WebGL · 9:16 · 0:40',
    tags: ['3D', 'Sound on', 'Brand'],
    accent: '#C6D63A',
    poster: '/img/reels/40s-3d-promo.png',
  },
  {
    slug: 'bullet-train-wash',
    file: 'bullet-train-wash.html',
    title: 'How a bullet train gets washed',
    kicker: 'Process animation',
    summary:
      'The wash cycle as a technical animation: gantry, brushes, water, and a train leaving spotless.',
    meta: 'WebGL · 9:16',
    tags: ['Process', 'Technical', 'Shorts / Reels'],
    accent: '#D9342B',
    poster: '/img/reels/bullet-train-wash.png',
  },
];

export const caseStudies = [
  {
    index: '01',
    title: 'Tokyo Bridge',
    place: 'Japan',
    body: 'A double cantilever bridge with truss sections completed on both sides in balance — the kind of site constraint that changes the machine, not the ambition.',
    tags: ['Rail', 'Complex site'],
  },
  {
    index: '02',
    title: 'Epcot Center',
    place: 'United States',
    body: "A public-facing installation where the wash has to disappear into the guest experience, not interrupt it.",
    tags: ['Transit', 'Public realm'],
  },
  {
    index: '03',
    title: 'Taiwan High Speed Rail',
    place: 'Taiwan',
    body: 'More than a decade of high-speed service, and a wash system specified for all-weather reliability.',
    tags: ['High-speed rail', 'All-weather'],
  },
];

export const india = {
  company: 'Nihon Sharyou Senjouki India Pvt. Ltd.',
  address: ['8F, Unit 820, 821 & 827, Spaze Platinum Tower', 'Malibu Towne, Badshahpur–Sohna Road', 'Sector 47, Gurugram, Haryana 122018'],
  lines: [
    'A team on the ground in Gurugram.',
    'One partner from first site visit to service.',
    'Japanese engineering, Indian support.',
  ],
};

export const japan = {
  company: 'Nihon Sharyou Senjouki Co., Ltd.',
  address: ['1-29-4 Chuo, Edogawa-ku', 'Tokyo 132-0021, Japan'],
  phone: '+81-33-651-9127',
};
