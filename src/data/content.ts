import type { GalleryCardItem } from '@/types';

export const GALLERY_ROW_LEFT: GalleryCardItem[] = [
  {
    badge: 'Plant Exterior',
    img: '/assets/images/factory-facility.jpg',
    alt: 'Pink Ice Cream manufacturing plant exterior',
    caption: 'Mother Dairy & Processing Facility',
  },
  {
    badge: 'Automated Lines',
    img: '/assets/images/production-line.webp',
    alt: 'High speed automated tub filling carousel line',
    caption: 'Continuous Automated Filling Line',
  },
  {
    badge: '-25°C Blast Storage',
    img: '/assets/images/cold-storage.webp',
    alt: 'High-bay cold storage warehouse with pallet racking',
    caption: '1,200 Pallet Deep Freeze High Bay',
  },
  {
    badge: 'Reefer Transport',
    img: '/assets/images/reefer-truck.webp',
    alt: 'Dedicated refrigerated transport truck loading cartons',
    caption: 'GPS Reefer Fleet Loading at Dock',
  },
  {
    badge: 'Extrusion & Glaze',
    img: '/assets/images/conveyor-bars.jpg',
    alt: 'Continuous pink ice cream dipping conveyor line',
    caption: 'Automated Kulfi & Bar Dipping Line',
  },
  {
    badge: 'Quality Lab',
    img: '/assets/images/indian_quality_lab.jpg',
    alt: 'Indian dairy quality scientist testing ice cream samples in NABL lab',
    caption: 'Daily NABL Microbiological Release Testing',
  },
];

export const GALLERY_ROW_RIGHT: GalleryCardItem[] = [
  {
    badge: 'Banquet Catering',
    img: '/assets/images/party-catering.webp',
    alt: 'Pink ice cream cart at outdoor wedding celebration',
    caption: 'Pink Striped Cart at Wedding Banquet',
  },
  {
    badge: 'Impulse Cones',
    img: '/assets/images/product-cones.jpg',
    alt: 'Belgian chocolate crispy waffle cone',
    caption: 'Double Belgian Chocolate Crown Cone',
  },
  {
    badge: 'Dipping Wells',
    img: '/assets/images/parlour-display.jpg',
    alt: 'Artisanal ice cream dipping counter display',
    caption: 'Café & Parlour Dipping Wells',
  },
  {
    badge: 'Portion Cups',
    img: '/assets/images/cup-caramel.jpg',
    alt: 'Caramel butterscotch sundae cup',
    caption: 'Caramel Butterscotch Portion Cup',
  },
  {
    badge: 'Celebration Sundae',
    img: '/assets/images/pink-sundae-rolls.jpg',
    alt: 'Artisanal rolled ice cream cup with berries',
    caption: 'Pink Celebration Rolled Ice Cream Tub',
  },
  {
    badge: 'Gourmet HoReCa',
    img: '/assets/images/cup-pistachio.jpg',
    alt: 'Pistachio nut fudge scoop cup',
    caption: 'Pistachio Nut Fudge Artisanal Gelato',
  },
  {
    badge: 'Retail Velocity',
    img: '/assets/images/indian_teens_icecream.jpg',
    alt: 'Indian teenagers happily enjoying strawberry pink and mango ice cream sticks outdoors',
    caption: 'Fast-Moving Popsicles & Duet Bars',
  },
  {
    badge: 'Consumer Smiles',
    img: '/assets/images/indian_girl_cone.jpg',
    alt: 'Smiling young Indian girl holding fresh ice cream scoops in a waffle cone',
    caption: 'Fresh Waffle Cone Scoop Delight',
  },
];

export const BUYER_CATEGORIES = [
  'Distributors & Stockists',
  'Hotels, Restaurants & Cafés',
  'Event Caterers & Banquets',
  'Modern Retail Supermarket Chains',
  'Corporate & Institutional Canteens',
  'Exclusive Franchise Seekers',
];

export const SUPPLY_STEPS = [
  {
    num: 1,
    name: 'Enquiry & Needs',
    desc: 'Share monthly volume, packaging mix, and target dispatch hubs.',
  },
  {
    num: 2,
    name: 'Quote & Samples',
    desc: 'Receive commercial tiered pricing and insulated sample kits within 24 hours.',
  },
  {
    num: 3,
    name: 'Slot Allocation',
    desc: 'Automated batch schedule reserved on our high-speed continuous freezers.',
  },
  {
    num: 4,
    name: 'Cold Dispatch',
    desc: 'Loaded at -22°C into live GPS & thermal-monitored reefer vehicles.',
  },
  {
    num: 5,
    name: 'Delivery & Restock',
    desc: 'Direct dock receipt with temperature log sign-off and recurring replenishment cycles.',
  },
];

export const INDUSTRY_CARDS = [
  {
    img: '/assets/images/indian_hotel_buffet.jpg',
    width: 800,
    height: 600,
    alt: 'Luxury Indian hotel dessert buffet with commercial ice cream pans and Indian chef',
    title: 'Hotels, Restaurants & Cafés (HoReCa)',
    reveal: 'High-butterfat culinary bases, 5L & 10L scoop tubs, bespoke signature flavours, and 6-day delivery schedules.',
  },
  {
    img: '/assets/images/party-catering.webp',
    width: 600,
    height: 450,
    alt: 'Ice cream station at wedding celebration with tubs on dry ice',
    title: 'Caterers & Mega Events',
    reveal: 'Insulated dry-ice cartons, branded cups, premium matka kulfis, and emergency same-day backup dispatches.',
  },
  {
    img: '/assets/images/indian_supermarket_freezer.jpg',
    width: 600,
    height: 450,
    alt: 'Modern Indian supermarket freezer aisle with shoppers choosing ice cream packs',
    title: 'Distributors & Retail Chains',
    reveal: 'Barcoded tamper-evident consumer tubs, high retail margins, branded freezer placement support, and full FSSAI compliance.',
  },
  {
    img: '/assets/images/cafe-freezer.webp',
    width: 600,
    height: 450,
    alt: 'Modern cafe display dipping freezer with colourful ice cream tubs',
    title: 'Cafés & Parlours',
    reveal: 'Compact 2L/4L flavour rotations, waffle cone supply, and sundae toppings pairing program.',
  },
  {
    img: '/assets/images/indian_packing_plant.jpg',
    width: 600,
    height: 450,
    alt: 'Indian dairy plant technicians inspecting and packing chilled ice cream tubs',
    title: 'Institutions & Canteens',
    reveal: 'Single-portion hygienic cups, contract volume SLAs, monthly credit terms, and quarterly audit reports.',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      '"During peak wedding season in November, we needed 14,000 litres delivered across 6 consecutive weekends. Pink Ice Cream met every delivery slot with zero temperature deviations at dock arrival."',
    role: 'Procurement Head, Luxury Hotel Group',
  },
  {
    quote:
      '"Their 5L catering tubs have the cleanest vanilla butterfat profile on the market. Our banquet chefs love the scoop consistency, and the wholesale pricing gave our margins a 7% boost."',
    role: 'Managing Director, Regional Event Catering Co.',
  },
  {
    quote:
      '"As a multi-city distributor managing 80+ retail superstores, reliable refrigerated logistics is everything. Their dedicated reefer trucks eliminate melting risks entirely."',
    role: 'Chief Commercial Officer, FMCG Distribution Network',
  },
  {
    quote:
      '"We switched our 18 cafe locations to their compact tub program. Having single-portion 100ml spoons-in-lid solved staff portioning wastage completely."',
    role: 'Operations Lead, Artisanal Coffee Chain',
  },
];

export const FAQS = [
  {
    q: 'What is your Minimum Order Quantity (MOQ)?',
    a: 'Our standard initial order minimum is 500 Litres for regional hub deliveries and 2,000 Litres for dedicated full-truckload (FTL) routes. We accommodate split-SKU assortments across catering tubs, cups, and cones within the same order.',
    sample: true,
    defaultOpen: true,
  },
  {
    q: 'What lead time do you require from PO to delivery?',
    a: 'For active contract partners within 300 km of our central plant, dispatches arrive within 24 to 48 hours. Interstate truckloads require 3 to 4 business days. Emergency banquet top-ups can be expedited from our nearest regional hub.',
    sample: true,
  },
  {
    q: 'How do you guarantee -18°C cold chain during transit?',
    a: 'All deliveries travel in insulated multi-temp reefer vehicles equipped with real-time GPS telemetry and digital temperature recorders. Consignees receive an automated temperature printout at the receiving dock prior to unloading.',
    sample: false,
  },
  {
    q: 'Can you produce custom flavours or private label packaging?',
    a: 'Yes. We provide contract co-packing and private-label formulation for retail supermarket chains and restaurant franchises ordering a minimum of 10,000 Litres per month.',
    sample: true,
  },
  {
    q: 'What are your standard B2B commercial payment terms?',
    a: 'New accounts operate on 50% advance / 50% on dock receipt for the first 3 billing cycles. Established distribution partners with approved credit evaluations qualify for 15 to 30 day revolving credit limits.',
    sample: true,
  },
  {
    q: 'Do you provide sample tasting kits before signing?',
    a: 'Yes. Verified commercial procurement managers and chefs can request a complimentary 6-flavour insulated sample kit delivered with dry ice directly to your office or test kitchen.',
    sample: false,
  },
];

export const HUB_LEAD_TIMES = [
  {
    hub: 'Mother Plant Hub',
    city: '(Gujarat)',
    radius: 'Ahmedabad, Vadodara, Surat, Rajkot',
    leadTime: 'Same Day / 12 Hours',
  },
  {
    hub: 'West Hub',
    city: '(Bhiwandi / Pune)',
    radius: 'Mumbai MMR, Pune, Nashik, Goa',
    leadTime: '18 - 24 Hours',
  },
  {
    hub: 'North Hub',
    city: '(Gurugram / Kundli)',
    radius: 'Delhi NCR, Jaipur, Chandigarh, Lucknow',
    leadTime: '24 - 36 Hours',
  },
  {
    hub: 'South Hub',
    city: '(Hosur / Bengaluru)',
    radius: 'Bengaluru, Mysuru, Chennai, Coimbatore',
    leadTime: '36 - 48 Hours',
  },
  {
    hub: 'Central Hub',
    city: '(Hyderabad)',
    radius: 'Hyderabad, Secunderabad, Nagpur, Vijayawada',
    leadTime: '24 - 36 Hours',
  },
  {
    hub: 'East Hub',
    city: '(Dankuni / Kolkata)',
    radius: 'Kolkata, Bhubaneswar, Patna, Ranchi',
    leadTime: '48 Hours',
  },
];

export const STATES_SERVED = [
  { label: 'Gujarat (12h)', title: 'Lead time: 12-24h' },
  { label: 'Maharashtra (24h)', title: 'Lead time: 18-24h' },
  { label: 'Delhi NCR (24h)', title: 'Lead time: 24h' },
  { label: 'Rajasthan (24h)', title: 'Lead time: 24h' },
  { label: 'Karnataka (36h)', title: 'Lead time: 36h' },
  { label: 'Telangana (36h)', title: 'Lead time: 36h' },
  { label: 'Tamil Nadu (36h)', title: 'Lead time: 36h' },
  { label: 'Madhya Pradesh (36h)', title: 'Lead time: 36h' },
  { label: 'West Bengal (48h)', title: 'Lead time: 48h' },
  { label: 'Punjab & Haryana (36h)', title: 'Lead time: 48h' },
];

export const FOOD_SAFETY_STAGES = [
  {
    num: 1,
    title: 'Dairy Farm Intake Testing',
    desc: 'Raw whole milk tankers are screened for antibiotic residues, aflatoxin, fat percentage, and SNF before offloading.',
  },
  {
    num: 2,
    title: 'HTST Pasteurisation',
    desc: 'High-Temperature Short-Time pasteurisation at 84°C eliminates all pathogenic bacteria while protecting dairy flavour notes.',
  },
  {
    num: 3,
    title: 'Two-Stage Homogenisation',
    desc: 'Pressure treatment at 2,500 PSI micronises butterfat globules into a uniform silky emulsion with zero ice graininess.',
  },
  {
    num: 4,
    title: '24-Hour Tank Ageing',
    desc: 'Aged in refrigerated stainless holding tanks at 4°C to fully crystallise milk fat and hydrate natural stabilisers.',
  },
  {
    num: 5,
    title: 'Continuous Dash Freezing',
    desc: 'Injected with filtered sterile air under positive pressure for precise, repeatable commercial overrun control.',
  },
  {
    num: 6,
    title: 'In-Line Metal & X-Ray Checks',
    desc: 'Every filled tub passes automated check-weighers and high-sensitivity magnetic detectors prior to case packing.',
  },
];

export const GROWTH_MILESTONES = [
  {
    year: '2018 — Inception & Mother Dairy Plant',
    text: 'Commenced commercial operations in Gujarat with an initial 5,000 litre/day continuous freezing line focused on HoReCa bulk catering tubs.',
  },
  {
    year: '2020 — Reefer Fleet Expansion',
    text: 'Commissioned our proprietary captive fleet of 20 multi-temperature GPS-monitored refrigerated trucks, eliminating third-party transporter melt risks.',
  },
  {
    year: '2022 — Automated Tub & Cone Line',
    text: 'Invested in automated Italian filling equipment expanding output to 15,000 litres/day. Introduced retail family tubs and crown waffle cones.',
  },
  {
    year: '2024 — High-Bay Cold Storage & Multi-Hub Grid',
    text: 'Inaugurated 1,200 pallet blast freeze facility at -25°C and established direct distribution hubs across Mumbai, Delhi NCR, and Bengaluru. Output exceeded 20,000 L/day.',
  },
  {
    year: 'Present — National B2B Partner',
    text: 'Supplying over 35 cities with 600,000 litres monthly capacity, supporting supermarket private labels, leading hotel chains, and event caterers nationwide.',
  },
];

export const RFQ_PRODUCT_OPTIONS = [
  { value: 'p-bulk-10l', label: '10L Catering Mega Tubs', defaultChecked: true },
  { value: 'p-bulk-5l', label: '5L HoReCa Scoop Tubs', defaultChecked: true },
  { value: 'p-tub-1000', label: '1000ml Retail Family Tubs', defaultChecked: false },
  { value: 'p-pint-500', label: '500ml Artisanal Pints', defaultChecked: false },
  { value: 'p-cone-crown', label: 'Double-Dip Crown Cones', defaultChecked: false },
  { value: 'p-cup-100', label: '100ml / 150ml Sealed Cups', defaultChecked: false },
  { value: 'p-kulfi-malai', label: 'Traditional Kulfi & Matka', defaultChecked: false },
  { value: 'p-party-box', label: 'Insulated Party Variety Boxes', defaultChecked: false },
];
