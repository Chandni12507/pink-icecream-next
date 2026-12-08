import type {
  HomeProductCard,
  HorecaAdditionalProduct,
  HorecaDemandProduct,
  HorecaPremiumProduct,
  ProductModalData,
  RetailProductCard,
} from '@/types';

export const HOME_PRODUCT_TABS: Array<{ id: string; label: string; cat: string }> = [
  { id: 'tab-all', label: 'All Formats', cat: 'all' },
  { id: 'tab-bulk', label: 'Bulk 5L & 10L', cat: 'bulk' },
  { id: 'tab-tubs', label: 'Retail Tubs', cat: 'tubs' },
  { id: 'tab-cups', label: 'Cups & Cones', cat: 'cups' },
  { id: 'tab-kulfi', label: 'Traditional Kulfi', cat: 'kulfi' },
  { id: 'tab-party', label: 'Party Packs', cat: 'party' },
];

export const HOME_PRODUCTS: HomeProductCard[] = [
  {
    id: 'p-bulk-10l',
    cat: 'bulk',
    name: 'Institutional Catering Tubs',
    sizes: '5 Litres & 10 Litres • Vanilla, Strawberry, Chocolate, Mango',
    pack: '5L / 10L Bulk',
    img: '/assets/images/product-bulk.svg',
    alt: 'Bulk 5 Litre & 10 Litre Commercial Catering Tubs',
  },
  {
    id: 'p-tubs-700',
    cat: 'tubs',
    name: 'Retail Consumer Tubs',
    sizes: '500ml & 1000ml • 18 Gourmet Flavours',
    pack: '500ml / 1000ml',
    img: '/assets/images/product-tubs.webp',
    alt: 'Retail Consumer Ice Cream Tubs',
  },
  {
    id: 'p-cones-120',
    cat: 'cups',
    name: 'Crisp Crown Cones',
    sizes: '120ml • Belgian Chocolate, Butterscotch, Double Berry',
    pack: '120ml (Case of 48)',
    img: '/assets/images/product-cones.jpg',
    alt: 'Crispy Double Chocolate Crown Waffle Cone',
  },
  {
    id: 'p-cups-100',
    cat: 'cups',
    name: 'Caramel Butterscotch Cups',
    sizes: '100ml & 150ml • Inbuilt Wooden Spoon, Praline Drizzle',
    pack: '100ml (Case of 72)',
    img: '/assets/images/product-cups.jpg',
    alt: 'Caramel Butterscotch Sundae Cup with Wooden Spoon',
  },
  {
    id: 'p-kulfi-stick',
    cat: 'kulfi',
    name: 'Royal Desi Kulfi & Dipped Bars',
    sizes: '60ml & 80ml • Malai, Berry Swirl, Kesar Pista',
    pack: '80ml (Case of 60)',
    img: '/assets/images/product-kulfi.jpg',
    alt: 'Pink Ice Cream Dipped Bars on Automated Line',
  },
  {
    id: 'p-party-24',
    cat: 'party',
    name: 'Celebration Sundae Cups',
    sizes: '24-Pack Variety Carton with Dry Ice Thermal Liners',
    pack: 'Box of 24 Assorted',
    img: '/assets/images/product-party.jpg',
    alt: 'Pink Ice Cream Celebration Sundae Rolls Cup',
  },
];

/* =========================================================================
   PDF PAGE 1 — RETAIL RANGE (CUPS, STICKS, CONES) WITH PRICING
   ========================================================================= */
export const RETAIL_PRODUCTS: RetailProductCard[] = [
  // CUPS
  {
    id: 'r-cup-vanilla',
    tag: '🥤 Cups',
    group: 'Cups',
    name: 'Vanilla Cup',
    desc: 'Smooth classic pure dairy vanilla ice cream served in a handy single-serve cup.',
    pack: 'Regular Cup',
    price: 5,
    priceLabel: '₹5',
    img: '/assets/images/product-cups.jpg',
    alt: 'Vanilla ice cream cup ₹5',
  },
  {
    id: 'r-cup-strawberry',
    tag: '🥤 Cups',
    group: 'Cups',
    name: 'Strawberry Cup',
    desc: 'Creamy pink orchard strawberry ice cream in a convenient individual cup.',
    pack: 'Regular Cup',
    price: 5,
    priceLabel: '₹5',
    img: '/assets/images/strawberry_cup.jpg',
    alt: 'Strawberry ice cream cup ₹5',
  },
  {
    id: 'r-cup-vanilla-big',
    tag: '🥤 Cups',
    group: 'Cups',
    name: 'Vanilla Big Cup',
    desc: 'Generous big-size pure dairy vanilla bean cup ideal for everyday retail freezers.',
    pack: 'Big Cup',
    price: 10,
    priceLabel: '₹10',
    img: '/assets/images/product-cups.jpg',
    alt: 'Vanilla Big ice cream cup ₹10',
  },
  {
    id: 'r-cup-strawberry-big',
    tag: '🥤 Cups',
    group: 'Cups',
    name: 'Strawberry Big Cup',
    desc: 'Big-size fruit-rich strawberry ice cream cup crafted with fresh cream.',
    pack: 'Big Cup',
    price: 10,
    priceLabel: '₹10',
    img: '/assets/images/strawberry_cup.jpg',
    alt: 'Strawberry Big ice cream cup ₹10',
  },

  // STICKS
  {
    id: 'r-stick-orange-bar',
    tag: '🍭 Sticks',
    group: 'Sticks',
    name: 'Orange Bar',
    desc: 'Zesty, tangy citrus orange ice lolly bar for instant cool refreshment.',
    pack: 'Single Stick Bar',
    price: 10,
    priceLabel: '₹10',
    img: '/assets/images/conveyor-bars.jpg',
    alt: 'Orange Bar ice cream stick ₹10',
  },
  {
    id: 'r-stick-mango-bar',
    tag: '🍭 Sticks',
    group: 'Sticks',
    name: 'Mango Bar',
    desc: 'Juicy ripe mango ice candy bar bursting with tropical summer flavour.',
    pack: 'Single Stick Bar',
    price: 10,
    priceLabel: '₹10',
    img: '/assets/images/product-kulfi.jpg',
    alt: 'Mango Bar ice cream stick ₹10',
  },
  {
    id: 'r-stick-grape-bar',
    tag: '🍭 Sticks',
    group: 'Sticks',
    name: 'Grape Bar',
    desc: 'Sweet black grape ice bar chilled to a crisp, fruity bite.',
    pack: 'Single Stick Bar',
    price: 10,
    priceLabel: '₹10',
    img: '/assets/images/parlour-tubs.jpg',
    alt: 'Grape Bar ice cream stick ₹10',
  },
  {
    id: 'r-stick-small-chocobar',
    tag: '🍭 Sticks',
    group: 'Sticks',
    name: 'Small Chocobar',
    desc: 'Creamy vanilla dairy core enrobed in a crisp dark chocolate shell.',
    pack: 'Small Stick Bar',
    price: 15,
    priceLabel: '₹15',
    img: '/assets/images/product-kulfi.jpg',
    alt: 'Small Chocobar ice cream stick ₹15',
  },
  {
    id: 'r-stick-big-chocobar',
    tag: '🍭 Sticks',
    group: 'Sticks',
    name: 'Big Chocobar',
    desc: 'Full-sized pure cream bar coated in rich Belgian-style snappy chocolate glaze.',
    pack: 'Big Stick Bar',
    price: 25,
    priceLabel: '₹25',
    img: '/assets/images/conveyor-bars.jpg',
    alt: 'Big Chocobar ice cream stick ₹25',
  },
  {
    id: 'r-stick-mango-duet',
    tag: '🍭 Sticks',
    group: 'Sticks',
    name: 'Mango Duet',
    desc: 'Silky vanilla cream heart wrapped inside an Alphonso mango ice shell.',
    pack: 'Duet Stick Bar',
    price: 25,
    priceLabel: '₹25',
    img: '/assets/images/product-kulfi.jpg',
    alt: 'Mango Duet ice cream stick ₹25',
  },
  {
    id: 'r-stick-raspberry-duet',
    tag: '🍭 Sticks',
    group: 'Sticks',
    name: 'Raspberry Duet',
    desc: 'Lush raspberry sorbet outer shell paired with a velvety pure dairy cream centre.',
    pack: 'Duet Stick Bar',
    price: 25,
    priceLabel: '₹25',
    img: '/assets/images/conveyor-bars.jpg',
    alt: 'Raspberry Duet ice cream stick ₹25',
  },

  // CONES
  {
    id: 'r-cone-butterscotch-small',
    tag: '🍦 Cones',
    group: 'Cones',
    name: 'Butterscotch Small Cone',
    desc: 'Crunchy biscuit cone filled with golden butterscotch cream and praline bits.',
    pack: 'Small Cone',
    price: 15,
    priceLabel: '₹15',
    img: '/assets/images/cup-caramel.jpg',
    alt: 'Butterscotch Small Cone ₹15',
  },
  {
    id: 'r-cone-butterscotch-big',
    tag: '🍦 Cones',
    group: 'Cones',
    name: 'Butterscotch Big Cone',
    desc: 'Large crisp chocolate-lined waffle cone loaded with caramelized butterscotch praline.',
    pack: 'Big Cone',
    price: 30,
    priceLabel: '₹30',
    img: '/assets/images/product-cones.jpg',
    alt: 'Butterscotch Big Cone ₹30',
  },
  {
    id: 'r-cone-chocolate-small',
    tag: '🍦 Cones',
    group: 'Cones',
    name: 'Chocolate Small Cone',
    desc: 'Rich cocoa ice cream swirled into a crisp chocolate-tipped wafer cone.',
    pack: 'Small Cone',
    price: 20,
    priceLabel: '₹20',
    img: '/assets/images/cone-chocolate.jpg',
    alt: 'Chocolate Small Cone ₹20',
  },
  {
    id: 'r-cone-chocolate-big',
    tag: '🍦 Cones',
    group: 'Cones',
    name: 'Chocolate Big Cone',
    desc: 'Indulgent double-chocolate big waffle cone topped with fudge and roasted nut crumble.',
    pack: 'Big Cone',
    price: 35,
    priceLabel: '₹35',
    img: '/assets/images/cone-chocolate.jpg',
    alt: 'Chocolate Big Cone ₹35',
  },
  {
    id: 'r-cone-vanilla-small',
    tag: '🍦 Cones',
    group: 'Cones',
    name: 'Vanilla Small Cone',
    desc: 'Classic pure dairy vanilla scoop in a light, crisp sugar cone.',
    pack: 'Small Cone',
    price: 10,
    priceLabel: '₹10',
    img: '/assets/images/product-cones.jpg',
    alt: 'Vanilla Small Cone ₹10',
  },
  {
    id: 'r-cone-vanilla-big',
    tag: '🍦 Cones',
    group: 'Cones',
    name: 'Vanilla Big Cone',
    desc: 'Full-sized crunchy waffle cone crowned with pure vanilla bean ice cream and choco tip.',
    pack: 'Big Cone',
    price: 25,
    priceLabel: '₹25',
    img: '/assets/images/product-cones.jpg',
    alt: 'Vanilla Big Cone ₹25',
  },
];

/* =========================================================================
   PDF PAGES 2 & 3 — PARTY PACKS (ALL 22 FLAVOURS, SHOWING 1/2 LTR "STARTING FROM" PRICE)
   ========================================================================= */
export const HORECA_PREMIUM_PRODUCTS: HorecaPremiumProduct[] = [
  {
    id: 'h-anjeer-badam',
    name: 'Anjeer Badam',
    desc: 'Sun-dried royal figs and slow-roasted almonds blended into rich dairy cream.',
    notes: [
      '1/2 Ltr Party Pack & bulk HORECA options',
      'Signature dryfruit & banquet crowd-pleaser',
    ],
    pack: '1/2 Ltr Party Pack & Bulk',
    startingPrice: 130,
    startingPriceLabel: 'Starting from ₹130',
    img: '/assets/images/cup-caramel.jpg',
    alt: 'Anjeer Badam ice cream party pack',
  },
  {
    id: 'h-american-dryfruit',
    name: 'American Dryfruit',
    desc: 'Rich dairy cream studded with roasted cashews, almonds, raisins, and candied fruit.',
    notes: [
      'Premium festive and catering dryfruit blend',
      'Available from 1/2 Ltr party packs upwards',
    ],
    pack: '1/2 Ltr Party Pack & Bulk',
    startingPrice: 130,
    startingPriceLabel: 'Starting from ₹130',
    img: '/assets/images/cup-pistachio.jpg',
    alt: 'American Dryfruit ice cream party pack',
    reverse: true,
  },
  {
    id: 'h-honey-almond',
    name: 'Honey Almond',
    desc: 'Wild-harvest honey swirled through toasted almond praline in smooth dairy cream.',
    notes: [
      'Balanced floral honey & crunchy almond notes',
      'Available from 1/2 Ltr party packs upwards',
    ],
    pack: '1/2 Ltr Party Pack & Bulk',
    startingPrice: 100,
    startingPriceLabel: 'Starting from ₹100',
    img: '/assets/images/cup-pistachio.jpg',
    alt: 'Honey Almond ice cream party pack',
  },
  {
    id: 'h-honey-dryfruit',
    name: 'Honey Dryfruit',
    desc: 'Golden blossom honey folded with roasted assorted dryfruits in dense cream.',
    notes: [
      'High-demand wedding & hospitality menu staple',
      'Available from 1/2 Ltr party packs upwards',
    ],
    pack: '1/2 Ltr Party Pack & Bulk',
    startingPrice: 130,
    startingPriceLabel: 'Starting from ₹130',
    img: '/assets/images/cup-caramel.jpg',
    alt: 'Honey Dryfruit ice cream party pack',
    reverse: true,
  },
  {
    id: 'h-caramel-nuts',
    name: 'Caramel Nuts',
    desc: 'Slow-cooked golden butter caramel ribboned through cream with crunchy roasted nuts.',
    notes: [
      'Top choice for hotel dessert counters',
      'Available from 1/2 Ltr party packs upwards',
    ],
    pack: '1/2 Ltr Party Pack & Bulk',
    startingPrice: 130,
    startingPriceLabel: 'Starting from ₹130',
    img: '/assets/images/cone-chocolate.jpg',
    alt: 'Caramel Nuts ice cream party pack',
  },
  {
    id: 'h-belgian-dark-chocolate',
    name: 'Belgian Dark Chocolate',
    desc: 'Deep, intense single-style dark cocoa cream formulated for chocolate connoisseurs.',
    notes: [
      'Rich bittersweet Belgian-style cocoa profile',
      'Available from 1/2 Ltr party packs upwards',
    ],
    pack: '1/2 Ltr Party Pack & Bulk',
    startingPrice: 135,
    startingPriceLabel: 'Starting from ₹135',
    img: '/assets/images/cone-chocolate.jpg',
    alt: 'Belgian Dark Chocolate ice cream party pack',
    reverse: true,
  },
  {
    id: 'h-caramel-brownie',
    name: 'Caramel Brownie',
    desc: 'Fudge brownie bites and salted butter caramel ribboned into velvety cream.',
    notes: [
      'Café favourite for plated desserts & sundaes',
      'Available from 1/2 Ltr party packs upwards',
    ],
    pack: '1/2 Ltr Party Pack & Bulk',
    startingPrice: 130,
    startingPriceLabel: 'Starting from ₹130',
    img: '/assets/images/parlour-display.jpg',
    alt: 'Caramel Brownie ice cream party pack',
  },
  {
    id: 'h-black-currant',
    name: 'Black Currant',
    desc: 'Bold, tart black currant fruit folded into dense slow-churned cream.',
    notes: [
      'Vibrant purple colour & crisp berry finish',
      'Available from 1/2 Ltr party packs upwards',
    ],
    pack: '1/2 Ltr Party Pack & Bulk',
    startingPrice: 130,
    startingPriceLabel: 'Starting from ₹130',
    img: '/assets/images/parlour-tubs.jpg',
    alt: 'Black Currant ice cream party pack',
    reverse: true,
  },
];

export const HORECA_DEMAND_PRODUCTS: HorecaDemandProduct[] = [
  {
    id: 'h-vanilla',
    name: 'Vanilla',
    desc: 'Classic pure dairy vanilla bean — essential base for desserts, shakes & banquets.',
    pack: '1/2 Ltr Party Pack & Bulk',
    startingPrice: 60,
    startingPriceLabel: 'Starting from ₹60',
    img: '/assets/images/product-cups.jpg',
  },
  {
    id: 'h-strawberry',
    name: 'Strawberry',
    desc: 'Fresh orchard strawberry ripple in smooth dairy cream for high-turn buffets.',
    pack: '1/2 Ltr Party Pack & Bulk',
    startingPrice: 60,
    startingPriceLabel: 'Starting from ₹60',
    img: '/assets/images/pink-sundae-rolls.jpg',
  },
  {
    id: 'h-mango',
    name: 'Mango',
    desc: 'Tropical ripe mango cream delivering sunny year-round Indian menu appeal.',
    pack: '1/2 Ltr Party Pack & Bulk',
    startingPrice: 75,
    startingPriceLabel: 'Starting from ₹75',
    img: '/assets/images/product-cups.jpg',
  },
  {
    id: 'h-chocolate',
    name: 'Chocolate',
    desc: 'Rich classic cocoa cream crafted for high-volume dessert & cafe counters.',
    pack: '1/2 Ltr Party Pack & Bulk',
    startingPrice: 75,
    startingPriceLabel: 'Starting from ₹75',
    img: '/assets/images/cone-chocolate.jpg',
  },
  {
    id: 'h-butterscotch',
    name: 'Butterscotch',
    desc: 'Golden toffee swirl with crunchy praline in velvety vanilla cream.',
    pack: '1/2 Ltr Party Pack & Bulk',
    startingPrice: 80,
    startingPriceLabel: 'Starting from ₹80',
    img: '/assets/images/cup-caramel.jpg',
  },
  {
    id: 'h-choco-chips',
    name: 'Choco Chips',
    desc: 'Creamy vanilla base studded generously with crisp dark chocolate chips.',
    pack: '1/2 Ltr Party Pack & Bulk',
    startingPrice: 110,
    startingPriceLabel: 'Starting from ₹110',
    img: '/assets/images/cone-chocolate.jpg',
  },
  {
    id: 'h-cookies-and-cream',
    name: 'Cookies & Cream',
    desc: 'Crunchy chocolate cookie crumbles swirled through smooth sweet cream.',
    pack: '1/2 Ltr Party Pack & Bulk',
    startingPrice: 130,
    startingPriceLabel: 'Starting from ₹130',
    img: '/assets/images/parlour-display.jpg',
  },
  {
    id: 'h-oreo',
    name: 'Oreo',
    desc: 'Classic dark cocoa wafer biscuit chunks blended into rich dairy cream.',
    pack: '1/2 Ltr Party Pack & Bulk',
    startingPrice: 130,
    startingPriceLabel: 'Starting from ₹130',
    img: '/assets/images/parlour-display.jpg',
  },
];

export const HORECA_ADDITIONAL_PRODUCTS: HorecaAdditionalProduct[] = [
  {
    id: 'h-tutti-frutti',
    name: 'Tutti Frutti',
    desc: 'Colourful mixed candied fruit pieces folded into smooth vanilla cream.',
    pack: '1/2 Ltr Party Pack & Bulk',
    startingPrice: 85,
    startingPriceLabel: 'Starting from ₹85',
    img: '/assets/images/pink-sundae-rolls.jpg',
  },
  {
    id: 'h-coffee-chips',
    name: 'Coffee Chips',
    desc: 'Roasted coffee dairy cream studded with crisp chocolate chip pieces.',
    pack: '1/2 Ltr Party Pack & Bulk',
    startingPrice: 90,
    startingPriceLabel: 'Starting from ₹90',
    img: '/assets/images/product-cups.jpg',
  },
  {
    id: 'h-green-pista',
    name: 'Green Pista',
    desc: 'Classic pistachio green cream enriched with roasted nut crunch.',
    pack: '1/2 Ltr Party Pack & Bulk',
    startingPrice: 90,
    startingPriceLabel: 'Starting from ₹90',
    img: '/assets/images/cup-pistachio.jpg',
  },
  {
    id: 'h-lychee',
    name: 'Lychee',
    desc: 'Delicate, refreshing lychee floral sweetness in silky light cream.',
    pack: '1/2 Ltr Party Pack & Bulk',
    startingPrice: 115,
    startingPriceLabel: 'Starting from ₹115',
    img: '/assets/images/parlour-tubs.jpg',
  },
  {
    id: 'h-mello-jello',
    name: 'Mello Jello',
    desc: 'Playful fruit jelly ripple folded into smooth cream for party counters.',
    pack: '1/2 Ltr Party Pack & Bulk',
    startingPrice: 130,
    startingPriceLabel: 'Starting from ₹130',
    img: '/assets/images/parlour-display.jpg',
  },
  {
    id: 'h-honeymoon-delight',
    name: 'Honeymoon Delight',
    desc: 'Golden honey cream with mixed fruits and nut crunch for festive banquets.',
    pack: '1/2 Ltr Party Pack & Bulk',
    startingPrice: 130,
    startingPriceLabel: 'Starting from ₹130',
    img: '/assets/images/product-tubs.webp',
  },
];

/* =========================================================================
   PRODUCT MODAL & DETAIL LOOKUP MAP (ALL 17 RETAIL + ALL 22 PARTY PACKS)
   ========================================================================= */
function getRetailServingNote(group: RetailProductCard['group']): string {
  if (group === 'Cones') {
    return 'Sealed with a chocolate-coated wafer barrier to keep the waffle cone crispy from factory freezer to first bite.';
  }
  if (group === 'Sticks') {
    return 'Hygienically flow-wrapped for grab-and-go retail freezers, kids’ treats, and instant cooling refreshment.';
  }
  return 'Includes an individual hygiene seal and spoon-friendly fill crafted for parlour displays and everyday enjoyment.';
}

function buildRetailModalMap(): Record<string, ProductModalData> {
  const map: Record<string, ProductModalData> = {};
  for (const item of RETAIL_PRODUCTS) {
    map[item.id] = {
      id: item.id,
      name: item.name,
      category: `Retail · ${item.group}`,
      pack: item.pack,
      priceLabel: item.priceLabel,
      img: item.img,
      desc: `${item.desc} Churned in our ISO 22000 certified Indian dairy facility using 100% pure milk cream and zero palm or vegetable oil, then blast-hardened at -25°C for a smooth, melt-in-the-mouth finish.`,
      highlights: [
        `Pack: ${item.pack}`,
        `Retail Price: ${item.priceLabel}`,
        'Base: 100% Real Milkfat',
        'Storage: -18°C Cold Chain',
      ],
      servingNote: getRetailServingNote(item.group),
      horeca: false,
    };
  }
  return map;
}

function makeHorecaSpec(
  tierLabel: string,
  flavourProfile: string,
  butterfat: string,
  startingPriceLabel: string,
  pairings: string[]
): NonNullable<ProductModalData['horecaSpecs']> {
  return {
    tierLabel,
    flavourProfile,
    butterfat,
    overrun: '50% Smooth Churn',
    storageTemp: '-18°C Cold Chain',
    shelfLife: '12 Months Sealed',
    moq: 'Bulk Commercial Supply',
    pairings,
    packOptions: [
      {
        slug: 'bulk-only',
        label: `HORECA Bulk Supply (${startingPriceLabel})`,
        yieldLabel: 'Starting from 1/2 Ltr',
        caseNote: 'Sealed pure dairy bulk catering & hospitality pack',
      },
    ],
  };
}

function buildHorecaModalMap(): Record<string, ProductModalData> {
  const map: Record<string, ProductModalData> = {};

  for (const item of HORECA_PREMIUM_PRODUCTS) {
    map[item.id] = {
      id: item.id,
      name: item.name,
      category: 'Party Pack · Signature Reserve',
      pack: `1/2 Ltr · ${item.startingPriceLabel}`,
      priceLabel: item.startingPriceLabel,
      img: item.img,
      desc: `${item.desc} Slow-churned with 100% pure dairy cream and zero vegetable oil for clean scooping on hotel buffets, banquet counters, and family celebrations (${item.startingPriceLabel}).`,
      horeca: true,
      horecaSpecs: makeHorecaSpec(
        'Signature Reserve',
        `${item.name} · Pure Dairy`,
        '12.5% Pure Dairy',
        item.startingPriceLabel,
        item.notes
      ),
    };
  }

  for (const item of HORECA_DEMAND_PRODUCTS) {
    map[item.id] = {
      id: item.id,
      name: item.name,
      category: 'Party Pack · Classic Menu',
      pack: `1/2 Ltr · ${item.startingPriceLabel}`,
      priceLabel: item.startingPriceLabel,
      img: item.img,
      desc: `${item.desc} Engineered for dense spoonability, consistent portioning, and vibrant pure-dairy flavour across cafés, restaurants, and events (${item.startingPriceLabel}).`,
      horeca: true,
      horecaSpecs: makeHorecaSpec(
        'Classic Staple',
        `${item.name} · Pure Dairy`,
        '11.5% Pure Dairy',
        item.startingPriceLabel,
        [
          'Plated hotel desserts, waffles & café thickshakes',
          'Wedding buffets and corporate banquet service',
        ]
      ),
    };
  }

  for (const item of HORECA_ADDITIONAL_PRODUCTS) {
    map[item.id] = {
      id: item.id,
      name: item.name,
      category: 'Party Pack · Specialty Flavour',
      pack: `1/2 Ltr · ${item.startingPriceLabel}`,
      priceLabel: item.startingPriceLabel,
      img: item.img,
      desc: `${item.desc} Crafted with real Indian dairy cream and signature aromatics to stand out on festive wedding counters, resort dessert bars, and party menus (${item.startingPriceLabel}).`,
      horeca: true,
      horecaSpecs: makeHorecaSpec(
        'Specialty Flavour',
        `${item.name} · Pure Dairy`,
        '11.2% Pure Dairy',
        item.startingPriceLabel,
        [
          'Themed banquet menus, family events & resort counters',
          'Parlour scoop displays & takeaway party packs',
        ]
      ),
    };
  }

  return map;
}

export const PRODUCT_MODAL_DATA: Record<string, ProductModalData> = {
  ...buildRetailModalMap(),
  ...buildHorecaModalMap(),
};
