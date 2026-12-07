// Single source of truth for business details and page copy. Edit here, rebuild, deploy.
export const site = {
  name: 'Pentron Computers',
  short: 'Pentron',
  url: 'https://www.pentroncomputers.com',
  description:
    'Pentron Computers, Tirur — laptops, desktops, gaming rigs, servers, printers and networking, plus chip-level repair, AMC contracts and data recovery for homes and businesses.',

  contactPerson: 'Saheer',
  phones: [
    { label: '+91 98955 35000', href: 'tel:+919895535000' },
    { label: '+91 99616 66366', href: 'tel:+919961666366' },
  ],
  // WhatsApp number in international format, digits only. Leave empty to hide WhatsApp buttons.
  whatsapp: '919895535000',
  // The first address is used for the Email button and search-engine data.
  emails: ['info@pentroncomputers.com', 'pentrontirur@gmail.com'],

  address: {
    lines: ['Kayalmadathil Arcade', 'Tanur Road, Naduvilangadi', 'Tirur, Kerala 676107'],
    street: 'Kayalmadathil Arcade, Tanur Road, Naduvilangadi',
    locality: 'Tirur',
    region: 'Kerala',
    postalCode: '676107',
  },
  mapLink: 'https://maps.app.goo.gl/SW5HDwY3TAYUhhyAA',
  mapEmbed:
    'https://www.google.com/maps?q=Pentron+Computers,+Tirur+-+Kadalundi+Rd,+Naduvilangadi,+Tirur,+Kerala+676107&output=embed',

  // Optional, e.g. 'Mon – Sat · 9:30 AM – 8:00 PM'. Leave empty to hide.
  hours: '',
  // Google Analytics 4 Measurement ID, e.g. 'G-XXXXXXXXXX'. Leave empty to disable tracking.
  gaId: '',
};

export type IconName =
  | 'building' | 'laptop' | 'server' | 'projector' | 'printer' | 'pos' | 'network' | 'mouse' | 'shield'
  | 'contract' | 'chip' | 'monitor' | 'apple' | 'firewall' | 'gamepad' | 'disk' | 'wrench';

export const sales: { title: string; text: string; icon: IconName }[] = [
  { title: 'B2B & Corporate IT Supply', text: 'Bulk hardware and IT procurement for offices, schools and institutions.', icon: 'building' },
  { title: 'Laptops, Desktops & Gaming Rigs', text: 'Everyday machines to custom-built gaming PCs, configured for how you work.', icon: 'laptop' },
  { title: 'Workstations & Servers', text: 'Reliable workstations and servers for design, accounts and business workloads.', icon: 'server' },
  { title: 'Interactive Panels & Projectors', text: 'Smart boards and projectors for classrooms and meeting rooms.', icon: 'projector' },
  { title: 'Printers, Plotters & Copiers', text: 'Home, office and large-format printing and copying.', icon: 'printer' },
  { title: 'POS & Billing Systems', text: 'Complete billing counters for shops, restaurants and retail.', icon: 'pos' },
  { title: 'Networking Equipment', text: 'Routers, switches, Wi-Fi and cabling for homes and offices.', icon: 'network' },
  { title: 'IT Accessories & Peripherals', text: 'Keyboards, mice, storage, cables and everything in between.', icon: 'mouse' },
  { title: 'Genuine Software Licensing', text: 'Licensed operating systems, office suites and antivirus.', icon: 'shield' },
];

export const services: { title: string; text: string; icon: IconName }[] = [
  { title: 'AMC & ASC Contracts', text: 'Annual maintenance that keeps your office running without surprises.', icon: 'contract' },
  { title: 'Chip-Level Repair', text: 'Board-level repair for laptops, desktops, all-in-ones and Macs.', icon: 'chip' },
  { title: 'Computer & Server Care', text: 'Servicing, upgrades, cleaning and OS installs.', icon: 'wrench' },
  { title: 'Projector & Monitor Repairs', text: 'Display, lamp, panel and power faults diagnosed and fixed.', icon: 'monitor' },
  { title: 'Printer, Plotter & Scanner Repairs', text: 'Paper jams, print quality and hardware faults sorted.', icon: 'printer' },
  { title: 'Mac Service & Support', text: 'MacBook and iMac repair, upgrades and software support.', icon: 'apple' },
  { title: 'Networking & Firewall', text: 'Network setup, Wi-Fi coverage and firewall configuration.', icon: 'firewall' },
  { title: 'Gaming Console Repair', text: 'PlayStation (PSP) and Xbox servicing and repairs.', icon: 'gamepad' },
  { title: 'Data Recovery', text: 'Recovering files from failed SSDs, hard drives and NAS.', icon: 'disk' },
];
