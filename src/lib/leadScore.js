// Scores a lead from 0–100 and labels it hot / warm / cold.
const TYPE = { 'Government facility': 22, 'Medical facility': 22, 'Post-construction': 22, 'Office building': 20, 'Warehouse / Industrial': 20, 'Bank / Financial': 20, 'School / Education': 20, 'Restaurant': 16, 'Retail shop': 16, 'Home / Residential': 10, 'Other': 8 };
const SIZE = { 'Under 2,000 sq ft': 6, '2,000 – 5,000 sq ft': 12, '5,000 – 15,000 sq ft': 20, '15,000+ sq ft': 25, 'Not sure': 8 };
const FREQ = { 'Daily': 25, 'Several times a week': 22, 'Weekly': 18, 'Bi-weekly': 14, 'Monthly': 10, 'One-time / Deep clean': 10 };
const TIME = { 'As soon as possible': 20, 'Within a month': 14, 'In 1–3 months': 7, 'Just researching': 0 };

export function scoreLead(l) {
  const parts = [
    ['Property type', TYPE[l.property_type] ?? 5],
    ['Facility size', SIZE[l.size] ?? 5],
    ['Frequency', FREQ[l.frequency] ?? 5],
    ['Timeline', TIME[l.timeline] ?? 0],
    ['Company name given', l.company?.trim() ? 4 : 0],
    ['Detailed message', (l.message?.trim().length ?? 0) > 40 ? 4 : 0],
  ];
  const score = Math.min(100, parts.reduce((s, [, v]) => s + v, 0));
  return { score, temperature: tempFor(score), parts };
}
export const tempFor = (s) => (s >= 70 ? 'hot' : s >= 45 ? 'warm' : 'cold');
