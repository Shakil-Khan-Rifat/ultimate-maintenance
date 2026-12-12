export const BUSINESS = {
  name: 'Ultimate Maintenance & Cleaning',
  short: 'Ultimate Maintenance',
  phone: '(208) 948-9263',
  phoneHref: 'tel:+12089489263',
  smsHref: 'sms:+12089489263',
  email: 'ultimatemcs208@gmail.com',
  website: 'ultimatemaintenanceandcleaning.com',
  hours: 'Mon–Sat · 7am–8pm · After-hours cleaning available',
};

export const AREAS = [
  { state: 'Idaho', abbr: 'ID', hq: true, cities: ['Boise', 'Meridian', 'Nampa', 'Kuna', 'Eagle', 'Caldwell'], note: 'Headquartered in the Treasure Valley, serving all of Idaho.' },
  { state: 'Utah', abbr: 'UT', cities: ['Salt Lake City'], note: 'Commercial crews serving Salt Lake City and the surrounding metro.' },
  { state: 'Colorado', abbr: 'CO', cities: ['Statewide'], note: 'Commercial and post-construction cleaning across Colorado.' },
];

export const PROPERTY_TYPES = [
  'Office building', 'Government facility', 'Medical facility', 'School / Education', 'Warehouse / Industrial',
  'Restaurant', 'Retail shop', 'Bank / Financial', 'Post-construction', 'Home / Residential', 'Other',
];
export const SIZES = ['Under 2,000 sq ft', '2,000 – 5,000 sq ft', '5,000 – 15,000 sq ft', '15,000+ sq ft', 'Not sure'];
export const FREQUENCIES = ['Daily', 'Several times a week', 'Weekly', 'Bi-weekly', 'Monthly', 'One-time / Deep clean'];
export const TIMELINES = ['As soon as possible', 'Within a month', 'In 1–3 months', 'Just researching'];
export const WORK_CATEGORIES = ['Office', 'Government', 'Medical', 'School', 'Warehouse', 'Restaurant', 'Retail', 'Bank', 'Post-construction', 'Residential'];

/** Prefixes site-relative paths (e.g. /images/x.jpg) with the deploy base, so the site works in a sub-folder like GitHub Pages. */
export const BASE = import.meta.env.BASE_URL;
export const asset = (p) => (p && p.startsWith('/') && !p.startsWith('//') ? BASE + p.slice(1) : p);
