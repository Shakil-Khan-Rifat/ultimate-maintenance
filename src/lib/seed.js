// Starter content shown until the team adds their own from the admin panel.
// Items flagged `sample: true` are placeholders — replace them with real reviews and jobs.
const t = (d) => new Date(Date.now() - d * 864e5).toISOString();
export const seedTestimonials = [
  { id: 's-t1', created_at: t(3), name: 'Sample Review', role: 'Office Manager · Boise', rating: 5, published: true, sample: true,
    text: 'Our office has never looked this good. The crew is on time, thorough, and they notice the details everyone else misses. Replace this placeholder with a real review from the admin panel.' },
  { id: 's-t2', created_at: t(9), name: 'Sample Review', role: 'Clinic Administrator · Meridian', rating: 5, published: true, sample: true,
    text: 'Medical spaces need a team you can trust. Communication is easy and the restrooms and exam rooms are spotless every morning. (Placeholder — edit or delete in Admin → Testimonials.)' },
  { id: 's-t3', created_at: t(15), name: 'Sample Review', role: 'Property Manager · Nampa', rating: 5, published: true, sample: true,
    text: 'They handled a post-construction clean on a tight deadline and the building was move-in ready. (Placeholder — add your newest testimonial from the admin panel.)' },
];
export const seedWorks = [
  { id: 's-w1', created_at: t(2), title: 'Corporate office nightly clean', category: 'Office', location: 'Boise, ID', image_url: '/images/hero-cart.jpg', published: true, featured: true, sample: true, description: 'Desks, glass, breakrooms and restrooms cleaned and restocked every night.' },
  { id: 's-w2', created_at: t(5), title: 'Floor care & burnishing', category: 'Office', location: 'Meridian, ID', image_url: '/images/janitor-floor.jpg', published: true, featured: false, sample: true, description: 'High-traffic hallway floors scrubbed and burnished to a shine.' },
  { id: 's-w3', created_at: t(8), title: 'Restroom sanitation & restock', category: 'Medical', location: 'Nampa, ID', image_url: '/images/restroom.jpg', published: true, featured: false, sample: true, description: 'Disinfecting high-touch surfaces and restocking supplies.' },
  { id: 's-w4', created_at: t(11), title: 'Residential deep clean', category: 'Residential', location: 'Eagle, ID', image_url: '/images/team-mop.jpg', published: true, featured: false, sample: true, description: 'Top-to-bottom dusting, mopping and detail work.' },
  { id: 's-w5', created_at: t(14), title: 'Surface disinfection', category: 'School', location: 'Kuna, ID', image_url: '/images/wipe-table.jpg', published: true, featured: false, sample: true, description: 'Desks and shared surfaces wiped down with eco-friendly products.' },
  { id: 's-w6', created_at: t(20), title: 'Move-out detail clean', category: 'Residential', location: 'Caldwell, ID', image_url: '/images/team-dust.jpg', published: true, featured: false, sample: true, description: 'High dusting, fixtures and floors detailed before handover.' },
];
