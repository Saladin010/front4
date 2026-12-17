export interface HeroSlide {
  id: string;
  headline: string;
  description: string;
  ctaLabel: string;
  href: string;
  image: string;
  alt: string;
}

export interface ProductItem {
  id: string;
  title: string;
  category: string;
  price: string;
  comparePrice?: string;
  badges: string[];
  frontImage: string;
  backImage: string;
  href: string;
}

export interface HotspotInfo {
  id: string;
  leftPct: number;
  topPct: number;
  title: string;
  category: string;
  price: string;
  href: string;
}

export interface CategoryCardItem {
  id: string;
  title: string;
  image: string;
  alt: string;
  href: string;
}

export interface JournalEntry {
  id: string;
  date: string;
  title: string;
  excerpt?: string;
  image: string;
  alt: string;
  href: string;
}

export interface FollowPost {
  id: string;
  image: string;
  alt: string;
  href: string;
}

export const ANNOUNCEMENT_MESSAGES = [
  'FREE STANDARD SHIPPING ON ALL ORDERS',
  'FREE RETURNS WITHIN 30 DAYS',
  '20% OFF WITH PURCHASES OF $200 OR MORE',
];

export const MEGAMENU_CATEGORIES = [
  { label: 'ALL', href: '#shop-all' },
  { label: 'TOPS', href: '#categories' },
  { label: 'BOTTOMS', href: '#categories' },
  { label: 'OUTERWEAR', href: '#categories' },
  { label: 'ACCESSORIES', href: '#categories' },
  { label: 'NEW ARRIVALS', href: '#new-arrivals' },
  { label: 'BEST SELLERS', href: '#best-sellers' },
  { label: 'SALE', href: '#best-sellers' },
];

export const MEGAMENU_COLLECTIONS = [
  { label: 'ELEMENTS', href: '#collections-about' },
  { label: 'MOTION', href: '#best-sellers' },
  { label: 'FREEDOM', href: '#new-arrivals' },
  { label: 'ESSENTIALS', href: '#best-sellers' },
];

export const MEGAMENU_PROMOS = [
  {
    title: 'JUST DROPPED',
    subtitle: 'LIMITED EDITION ARCHITECTURAL DAYPACK',
    image:
      'https://framerusercontent.com/images/N6ausDEX6KQB23EM1R2C2UhNFk.jpg?scale-down-to=512&width=1280&height=896',
    alt: 'Close-up of the zipped front pocket on a brown leather backpack',
    href: '#new-arrivals',
  },
  {
    title: 'BLACK FRIDAY SALE',
    subtitle: 'SAVE UP TO 20% OFF ON SELECT ITEMS',
    image:
      'https://framerusercontent.com/images/ROJvRZzraJIPVF1E7Bjg21cwc.jpg?scale-down-to=512&width=1280&height=896',
    alt: 'Stacks of folded black and grey hoodies',
    href: '#best-sellers',
  },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'between-seasons',
    headline: 'BETWEEN SEASONS',
    description:
      'LAYER UP FOR CHANGING WEATHER WITH VERSATILE PIECES DESIGNED FOR ADAPTABILITY. PREMIUM MATERIALS MEET CONSIDERED DESIGN.',
    ctaLabel: 'SHOP NOW',
    href: '#categories',
    image:
      'https://framerusercontent.com/images/8gqTSINX7hptd4ZpZhFcjP9JvhE.jpg?scale-down-to=2048&width=2200&height=1200',
    alt: 'Three models in grey, steel-blue and black hooded rain jackets against a dark background',
  },
  {
    id: 'curated-gifts',
    headline: 'CURATED GIFTS',
    description:
      'FIND THE PERFECT PRESENT WITH OUR CURATED SELECTION OF PREMIUM PIECES. TIMELESS DESIGNS FOR THOSE WHO APPRECIATE QUALITY.',
    ctaLabel: 'SHOP NOW',
    href: '#categories',
    image:
      'https://framerusercontent.com/images/XKploSb7T2uX1ctVoUmRVVUBE.jpg?scale-down-to=2048&width=2200&height=1200',
    alt: 'Brown leather backpack, black bucket hat, socks and folded clothing laid out on a dark surface',
  },
  {
    id: 'just-dropped',
    headline: 'JUST DROPPED',
    description: 'LIMITED EDITION RELEASE, AVAILABLE NOW',
    ctaLabel: 'SHOP NOW',
    href: '#new-arrivals',
    image:
      'https://framerusercontent.com/images/6txSBkPhzyrFYoV59NZqRF3A.jpg?scale-down-to=2048&width=2200&height=1200',
    alt: 'Close-up of a cream T-shirt with an arch-shaped graphic print',
  },
];

export const NEW_ARRIVALS_FEATURE = {
  title: 'NEW ARRIVALS',
  ctaLabel: 'SHOP NOW',
  href: '#new-arrivals',
  image:
    'https://framerusercontent.com/images/ShqTo2F5a7sLxDmCPO2CSO76iQ.jpg?scale-down-to=1024&width=1280&height=896',
  alt: 'Model wearing a cream T-shirt with a black and white architectural print',
  hotspot: {
    id: 'na-hotspot',
    leftPct: 65,
    topPct: 53,
    title: 'FREEDOM GRAPHIC TEE',
    category: 'TOPS',
    price: '85$',
    href: '#new-arrivals',
  } satisfies HotspotInfo,
};

export const NEW_ARRIVALS_PRODUCTS: ProductItem[] = [
  {
    id: 'freedom-graphic-tee',
    title: 'FREEDOM GRAPHIC TEE',
    category: 'TOPS',
    price: '85$',
    badges: ['NEW'],
    frontImage:
      'https://framerusercontent.com/images/dme8alnnqhfLlGi5KFRRBSAZI.jpg?scale-down-to=512&width=1280&height=896',
    backImage:
      'https://framerusercontent.com/images/qAeyiGFXiDQFH5wkI9sI4Ylmw7o.jpg?scale-down-to=512&width=1280&height=896',
    href: '#new-arrivals',
  },
  {
    id: 'freedom-oversized-hoodie',
    title: 'FREEDOM OVERSIZED HOODIE',
    category: 'TOPS',
    price: '165$',
    badges: ['NEW'],
    frontImage:
      'https://framerusercontent.com/images/9UPovYKnU5WNJNrgfiUnSzskoRo.jpg?scale-down-to=512&width=1280&height=896',
    backImage:
      'https://framerusercontent.com/images/6xXeIlNFe02iIVsQ7QOEQ7Nk.jpg?scale-down-to=512&width=1280&height=896',
    href: '#new-arrivals',
  },
  {
    id: 'freedom-statement-crewneck',
    title: 'FREEDOM STATEMENT CREWNECK',
    category: 'TOPS',
    price: '145$',
    badges: ['NEW'],
    frontImage:
      'https://framerusercontent.com/images/DpvLjUaPIxOfg3RJ9ejtHiciM.jpg?scale-down-to=512&width=1280&height=896',
    backImage:
      'https://framerusercontent.com/images/Wdx2HcyxEzbaeqS7ev399d6Lhw.jpg?scale-down-to=512&width=1280&height=896',
    href: '#new-arrivals',
  },
  {
    id: 'freedom-track-pants',
    title: 'FREEDOM TRACK PANTS',
    category: 'BOTTOMS',
    price: '195$',
    badges: ['NEW', 'BEST SELLER'],
    frontImage:
      'https://framerusercontent.com/images/rlaCt48IZT59cibH9hkmkbZrQtI.jpg?scale-down-to=512&width=1280&height=896',
    backImage:
      'https://framerusercontent.com/images/5w9cfcAxNpjDZ270ZHYZ8dpiGDc.jpg?scale-down-to=512&width=1280&height=896',
    href: '#new-arrivals',
  },
];

export const BEST_SELLERS_FEATURE = {
  title: 'BEST SELLERS',
  ctaLabel: 'SHOP NOW',
  href: '#best-sellers',
  image:
    'https://framerusercontent.com/images/FXLfBdemQHg5Qj9lOwr6s7HXZbI.jpg?scale-down-to=1024&width=1280&height=896',
  alt: 'Close-up of the zipped chest pocket on a black technical jacket',
  hotspot: {
    id: 'bs-hotspot',
    leftPct: 63,
    topPct: 60,
    title: 'MOTION TRACK JACKET',
    category: 'OUTERWEAR',
    price: '165$',
    href: '#best-sellers',
  } satisfies HotspotInfo,
};

export const BEST_SELLERS_PRODUCTS: ProductItem[] = [
  {
    id: 'essential-tee',
    title: 'ESSENTIAL TEE',
    category: 'TOPS',
    price: '65$',
    comparePrice: '78$',
    badges: ['SALE', 'BEST SELLER'],
    frontImage:
      'https://framerusercontent.com/images/tDGPTgqWfiHWGpL1AX3MCoIEA.jpg?scale-down-to=512&width=1280&height=896',
    backImage:
      'https://framerusercontent.com/images/Yd9R8SooKn1gE4RLrYSdis543BM.jpg?scale-down-to=512&width=1280&height=896',
    href: '#best-sellers',
  },
  {
    id: 'motion-track-jacket',
    title: 'MOTION TRACK JACKET',
    category: 'OUTERWEAR',
    price: '165$',
    badges: ['BEST SELLER'],
    frontImage:
      'https://framerusercontent.com/images/EU6knsVnQ5IBbncuX7eB5DY05EU.jpg?scale-down-to=512&width=1280&height=896',
    backImage:
      'https://framerusercontent.com/images/oMSvj65ozXBjLeaCXkjCpCEEeoc.jpg?scale-down-to=512&width=1280&height=896',
    href: '#best-sellers',
  },
  {
    id: 'elements-weather-jacket',
    title: 'ELEMENTS WEATHER JACKET',
    category: 'OUTERWEAR',
    price: '185$',
    badges: ['BEST SELLER'],
    frontImage:
      'https://framerusercontent.com/images/fr93F4DIYRzCORVnKf2VRFqmnU.jpg?scale-down-to=512&width=1280&height=896',
    backImage:
      'https://framerusercontent.com/images/5oieenPCmg70VEIMy8vWbVQjsyg.jpg?scale-down-to=512&width=1280&height=896',
    href: '#best-sellers',
  },
  {
    id: 'motion-tech-shorts',
    title: 'MOTION TECH SHORTS',
    category: 'BOTTOMS',
    price: '125$',
    badges: ['BEST SELLER'],
    frontImage:
      'https://framerusercontent.com/images/qlV8qENoamdmCeBYlFcIbFtBX0.jpg?scale-down-to=512&width=1280&height=896',
    backImage:
      'https://framerusercontent.com/images/NHGhYeIEr5HmozD8QIMgL7bCms.jpg?scale-down-to=512&width=1280&height=896',
    href: '#best-sellers',
  },
];

export const PRODUCT_DISPLAY_PANELS = [
  {
    id: 'display-trousers',
    image:
      'https://framerusercontent.com/images/QnjPU1zOWtNjPZtBPpgHzKv8E.jpg?scale-down-to=1024&width=1280&height=896',
    alt: 'Model in slate-blue technical trousers, cropped at the waist',
    hotspot: {
      id: 'pd-trousers',
      leftPct: 60,
      topPct: 47,
      title: 'FREEDOM TRACK PANTS',
      category: 'BOTTOMS',
      price: '195$',
      href: '#new-arrivals',
    } satisfies HotspotInfo,
  },
  {
    id: 'display-jacket',
    image:
      'https://framerusercontent.com/images/yiwGqGFXVOLSppnPlJ7n37p2ezI.jpg?scale-down-to=1024&width=1280&height=896',
    alt: 'Side profile of a model in a steel-blue hooded rain jacket with water droplets',
    hotspot: {
      id: 'pd-jacket',
      leftPct: 37,
      topPct: 66,
      title: 'ELEMENTS WEATHER JACKET',
      category: 'OUTERWEAR',
      price: '185$',
      href: '#best-sellers',
    } satisfies HotspotInfo,
  },
];

export const CATEGORY_CARDS: CategoryCardItem[] = [
  {
    id: 'tops',
    title: 'TOPS',
    image:
      'https://framerusercontent.com/images/xloOTP7Fud71cpPDcKyE3yzb8MI.png?scale-down-to=512&width=1280&height=896',
    alt: 'Black T-shirt',
    href: '#new-arrivals',
  },
  {
    id: 'bottoms',
    title: 'BOTTOMS',
    image:
      'https://framerusercontent.com/images/ppyeHGRd7XFQvhAX6jV2ZLwatI.png?scale-down-to=512&width=1280&height=896',
    alt: 'Black track pants',
    href: '#new-arrivals',
  },
  {
    id: 'outerwear',
    title: 'OUTERWEAR',
    image:
      'https://framerusercontent.com/images/F4vmhR5vRnh3IP2YlzKDJ1YXY.png?scale-down-to=512&width=1280&height=896',
    alt: 'Black hooded technical jacket',
    href: '#best-sellers',
  },
  {
    id: 'accessories',
    title: 'ACCESSORIES',
    image:
      'https://framerusercontent.com/images/v14DO0SPxGXBia6SbmVmgtFHE.png?scale-down-to=512&width=1280&height=896',
    alt: 'Black crossbody side bag',
    href: '#categories',
  },
];

export const COLLECTIONS_ABOUT_PANELS = [
  {
    id: 'collections',
    ctaLabel: 'SHOP NOW',
    titleLines: ['EXPLORE', 'OUR', 'COLLECTIONS'],
    image:
      'https://framerusercontent.com/images/Bqu1YbtLNP6KpNMpw9Wnp1oQOJA.jpg?scale-down-to=1024&width=1920&height=1344',
    alt: 'Three models in a navy T-shirt, grey quarter-zip and cream T-shirt',
    href: '#new-arrivals',
  },
  {
    id: 'about',
    ctaLabel: 'ABOUT US',
    titleLines: ['BUILT', 'FOR REAL', 'PERFORMANCE'],
    image:
      'https://framerusercontent.com/images/aHmupIkpNbiTWcrio0jHVxTg4OU.png?scale-down-to=1024&width=2816&height=1536',
    alt: 'Portrait of a model with a buzz cut in a black hooded jacket',
    href: '#journal',
  },
];

export const FOLLOW_US_POSTS: FollowPost[] = [
  {
    id: 'ig-1',
    image: 'https://framerusercontent.com/images/DizW5kXT7xxMVpXDopDPFuR0.jpg?width=448&height=640',
    alt: 'Man in a grey hoodie holding a coffee cup, leaning against a white wall',
    href: 'https://instagram.com',
  },
  {
    id: 'ig-2',
    image: 'https://framerusercontent.com/images/QJMQzCm9qcBccSiAcUBneGEtKI.jpg?width=448&height=640',
    alt: 'Man in a black sweatshirt with a cream geometric print beside a gallery window',
    href: 'https://instagram.com',
  },
  {
    id: 'ig-3',
    image: 'https://framerusercontent.com/images/ksP7THcfZzIV3XKdZ8vxGMD8FTE.jpg?width=448&height=640',
    alt: 'Man in a black bucket hat and jacket looking at his phone',
    href: 'https://instagram.com',
  },
  {
    id: 'ig-4',
    image: 'https://framerusercontent.com/images/rd2dN8dz2P6TfxT2c3yZvVeVZpc.jpg?width=448&height=640',
    alt: 'Man in a grey quarter-zip leaning against a concrete wall',
    href: 'https://instagram.com',
  },
  {
    id: 'ig-5',
    image: 'https://framerusercontent.com/images/mPQdCH6ckEp8tdF5pgyfJFOPhWU.jpg?width=448&height=640',
    alt: 'Man in a grey T-shirt and shorts inside a concrete building',
    href: 'https://instagram.com',
  },
  {
    id: 'ig-6',
    image: 'https://framerusercontent.com/images/jsvYbeJ18ljUjIiSoJktqg6TP4Y.jpg?width=448&height=640',
    alt: 'Man in a cream sweatshirt and black trousers standing by a window',
    href: 'https://instagram.com',
  },
  {
    id: 'ig-7',
    image: 'https://framerusercontent.com/images/kIzr8T0nXoRznfCe98ltDIfnFU.jpg?width=448&height=640',
    alt: 'Man with curly hair in a black zip jacket in a concrete space',
    href: 'https://instagram.com',
  },
  {
    id: 'ig-8',
    image: 'https://framerusercontent.com/images/EoPd16HE0a7g0agWBcu09WbDczo.jpg?width=448&height=640',
    alt: 'Man in a black long-sleeve top and grey joggers in a gym',
    href: 'https://instagram.com',
  },
  {
    id: 'ig-9',
    image: 'https://framerusercontent.com/images/8S1rOEsmTsaGaTyBNNA49FVxa0.jpg?width=448&height=640',
    alt: 'Man in a blue hooded rain jacket on a rooftop',
    href: 'https://instagram.com',
  },
  {
    id: 'ig-10',
    image: 'https://framerusercontent.com/images/NDxBZFmSebczlFkVRMrK6Lov0.jpg?width=448&height=640',
    alt: 'Man in a black T-shirt and olive cargo pants leaning on concrete',
    href: 'https://instagram.com',
  },
];

export const JOURNAL_FEATURED: JournalEntry = {
  id: 'evolution-of-technical-wear',
  date: '12/6/24',
  title: 'THE EVOLUTION OF TECHNICAL WEAR',
  excerpt:
    'The landscape of technical apparel has shifted dramatically. What began as purely functional design has transformed into something more considered - where performance meets architectural intention. This evolution mirrors our own journey in creating garments that serve both purpose and form.',
  image:
    'https://framerusercontent.com/images/k9X7BwFyjljCbl8q4mX6kp0nPI.jpg?scale-down-to=1024&width=2816&height=1536',
  alt: 'Water droplets beading on black water-resistant fabric',
  href: '#journal',
};

export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: 'moving-through-cities',
    date: '12/6/24',
    title: 'MOVING THROUGH CITIES',
    image:
      'https://framerusercontent.com/images/pRSF3ie9u29K42AIkVizUhtPFos.jpg?scale-down-to=512&width=2816&height=1536',
    alt: 'Three people in black hoodies walking past a frosted glass wall',
    href: '#journal',
  },
  {
    id: 'night-shift',
    date: '12/6/24',
    title: 'NIGHT SHIFT',
    image:
      'https://framerusercontent.com/images/4YS2erneoVBUDXp66O2uwDvjjaE.jpg?scale-down-to=512&width=2816&height=1536',
    alt: 'Man in a black jacket on a wet street at night beside rising steam',
    href: '#journal',
  },
  {
    id: 'weight-of-purpose',
    date: '12/6/24',
    title: 'THE WEIGHT OF PURPOSE',
    image:
      'https://framerusercontent.com/images/FG2LWwzL6LUQPimvaWtxuUHJg.jpg?scale-down-to=512&width=2816&height=1536',
    alt: 'Man working on leather bags at a workshop table',
    href: '#journal',
  },
];

export const FOOTER_COLUMNS = [
  {
    heading: 'CATEGORIES',
    links: [
      { label: 'ALL', href: '#categories' },
      { label: 'TOPS', href: '#categories' },
      { label: 'BOTTOMS', href: '#categories' },
      { label: 'OUTERWEAR', href: '#categories' },
      { label: 'ACCESSORIES', href: '#categories' },
      { label: 'NEW ARRIVALS', href: '#new-arrivals' },
      { label: 'BEST SELLERS', href: '#best-sellers' },
      { label: 'SALE', href: '#best-sellers' },
    ],
  },
  {
    heading: 'SUPPORT',
    links: [
      { label: 'MY ACCOUNT', href: '#top' },
      { label: 'PAYMENT METHODS', href: '#top' },
      { label: 'RETURNS & REFUNDS', href: '#top' },
      { label: 'SHIPPING & DELIVERY', href: '#top' },
      { label: 'TERMS & CONDITIONS', href: '#top' },
      { label: 'PRIVACY POLICY', href: '#top' },
    ],
  },
  {
    heading: 'ABOUT',
    links: [
      { label: 'ABOUT AXIOM', href: '#collections-about' },
      { label: 'JOURNAL', href: '#journal' },
      { label: 'CONTACT', href: '#footer' },
    ],
  },
  {
    heading: 'SOCIAL MEDIA',
    links: [
      { label: 'INSTAGRAM', href: 'https://instagram.com' },
      { label: 'X / TWITTER', href: 'https://x.com' },
      { label: 'YOUTUBE', href: 'https://youtube.com' },
      { label: 'FACEBOOK', href: 'https://facebook.com' },
      { label: 'TWITCH', href: 'https://twitch.tv' },
    ],
  },
];

export const FOOTER_BANNER_IMAGE =
  'https://framerusercontent.com/images/t1aQQd7NjJk7OOlYZBbCT7ggWEw.webp?scale-down-to=2048&width=2816&height=1109';
