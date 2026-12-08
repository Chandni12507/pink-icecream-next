import type { SiteConfig } from '@/types';

export const BRAND_NAME = 'Pink Ice Cream';

export const CONFIG: SiteConfig = {
  brandName: BRAND_NAME,
  tagline: 'Bulk ice cream, delivered cold.',
  phone: '+91 8790892880',
  email: 'Babafoodproducts2880@gmail.com',
  address: '3-4-143/2, Annapurna Colony, Mallapur, Nacharam, Uppal, Hyderabad-500076, Medchal Dist., Telangana',
  whatsappNumber: '918790892880',
  hours: 'Mon – Sat: 08:00 – 20:00 IST',
  capacity: {
    monthlyLitres: 600000,
    dailyLitres: 20000,
    coldStoragePallets: 1200,
    fleetVehicles: 48,
    citiesCovered: 35,
    truckLitres: 3000,
    leadDays: {
      local: 1,
      state: 2,
      other: 4,
    },
  },
  moq: '500 Litres',
  fssaiNumber: '100XXXXXXXXXXX',
  isoCert: 'ISO 22000:2018 Certified',
  haccpCert: 'HACCP Food Safety Certified',
};
