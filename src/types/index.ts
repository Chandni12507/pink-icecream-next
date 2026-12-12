export interface LeadDaysConfig {
  local: number;
  state: number;
  other: number;
}

export interface CapacityConfig {
  monthlyLitres: number;
  dailyLitres: number;
  coldStoragePallets: number;
  fleetVehicles: number;
  citiesCovered: number;
  truckLitres: number;
  leadDays: LeadDaysConfig;
}

export interface SiteConfig {
  brandName: string;
  tagline: string;
  phone: string;
  email: string;
  secondaryEmail: string;
  address: string;
  mapUrl: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  whatsappNumber: string;
  hours: string;
  capacity: CapacityConfig;
  moq: string;
  fssaiNumber: string;
  isoCert: string;
  haccpCert: string;
}

export interface CartItem {
  id: string;
  name: string;
  category: string;
  pack: string;
  img: string;
  qty: number;
}

export interface QuoteItem {
  id: string;
  name: string;
  pack: string;
  qty: number;
}

export interface HorecaPackOption {
  slug: string;
  label: string;
  yieldLabel: string;
  caseNote: string;
}

export interface HorecaSpecDetails {
  tierLabel: string;
  flavourProfile: string;
  butterfat: string;
  overrun: string;
  storageTemp: string;
  shelfLife: string;
  moq: string;
  pairings: string[];
  packOptions: HorecaPackOption[];
}

export type ProductModalData = {
  id: string;
  name: string;
  category: string;
  pack: string;
  priceLabel?: string;
  img: string;
  desc: string;
  highlights?: string[];
  servingNote?: string;
  horeca: boolean;
  horecaSpecs?: HorecaSpecDetails;
};

export interface HomeProductCard {
  id: string;
  cat: 'bulk' | 'tubs' | 'cups' | 'kulfi' | 'party';
  name: string;
  sizes: string;
  pack: string;
  img: string;
  alt: string;
}

export interface RetailProductCard {
  id: string;
  tag: string;
  group: 'Cups' | 'Sticks' | 'Cones';
  name: string;
  desc: string;
  pack: string;
  price: number;
  priceLabel: string;
  img: string;
  alt: string;
}

export interface HorecaPremiumProduct {
  id: string;
  name: string;
  desc: string;
  notes: string[];
  pack: string;
  startingPrice: number;
  startingPriceLabel: string;
  img: string;
  alt: string;
  reverse?: boolean;
}

export interface HorecaDemandProduct {
  id: string;
  name: string;
  desc: string;
  pack: string;
  startingPrice: number;
  startingPriceLabel: string;
  img: string;
}

export interface HorecaAdditionalProduct {
  id: string;
  name: string;
  desc: string;
  pack: string;
  startingPrice: number;
  startingPriceLabel: string;
  img: string;
}

export interface VolumePrefill {
  volume: string;
  frequency: 'weekly' | 'fortnightly' | 'monthly';
  distance: 'local' | 'state' | 'other';
}

export interface RfqSubmission {
  buyerType: string;
  channel?: 'retail' | 'bulk' | 'all';
  company: string;
  contact: string;
  phone: string;
  email: string;
  city: string;
  state: string;
  deliveryAddress?: string;
  volume: string;
  frequency: string;
  gst: string;
  products: string[];
  quoteItems?: CartItem[];
  message: string;
  timestamp: string;
}

export interface EnquirySubmission {
  refId: string;
  type: 'Retail' | 'Bulk';
  name: string;
  phone: string;
  email: string;
  company: string;
  city: string;
  state: string;
  volume: string;
  frequency: string;
  message: string;
  products: CartItem[];
  timestamp: string;
}

export interface GalleryCardItem {
  badge: string;
  img: string;
  alt: string;
  caption: string;
}
