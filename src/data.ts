// Curated premium imagery (Pexels, royalty-free)
export const IMAGES = {
  hero: 'https://images.pexels.com/photos/16573669/pexels-photo-16573669.jpeg?auto=compress&cs=tinysrgb&w=1920',
  heroAlt: 'https://images.pexels.com/photos/8134847/pexels-photo-8134847.jpeg?auto=compress&cs=tinysrgb&w=1920',
  cta: 'https://images.pexels.com/photos/8134745/pexels-photo-8134745.jpeg?auto=compress&cs=tinysrgb&w=1920',
  aboutOffice: 'https://images.pexels.com/photos/8815909/pexels-photo-8815909.jpeg?auto=compress&cs=tinysrgb&w=1280',
  family: 'https://images.pexels.com/photos/7415055/pexels-photo-7415055.jpeg?auto=compress&cs=tinysrgb&w=1280',
  map: 'https://images.pexels.com/photos/15478300/pexels-photo-15478300.jpeg?auto=compress&cs=tinysrgb&w=1280',
};

export type Property = {
  id: string;
  title: string;
  location: string;
  price: number;
  beds: number;
  baths: number;
  area: number;
  type: 'Villa' | 'Apartment' | 'Penthouse' | 'Commercial' | 'Office' | 'Land';
  status: 'For Sale' | 'For Rent' | 'New';
  featured?: boolean;
  image: string;
  tag?: string;
};

export const properties: Property[] = [
  {
    id: 'p1', title: 'Azure Cliffside Villa', location: 'Malibu, California',
    price: 12500000, beds: 6, baths: 7, area: 8200, type: 'Villa', status: 'For Sale',
    featured: true, tag: 'Signature',
    image: 'https://images.pexels.com/photos/16573669/pexels-photo-16573669.jpeg?auto=compress&cs=tinysrgb&w=1280',
  },
  {
    id: 'p2', title: 'The Marble Penthouse', location: 'Manhattan, New York',
    price: 8950000, beds: 4, baths: 5, area: 4100, type: 'Penthouse', status: 'New',
    featured: true,
    image: 'https://images.pexels.com/photos/7377669/pexels-photo-7377669.jpeg?auto=compress&cs=tinysrgb&w=1280',
  },
  {
    id: 'p3', title: 'Côte d\'Or Modern Estate', location: 'Beverly Hills, California',
    price: 18750000, beds: 7, baths: 9, area: 11200, type: 'Villa', status: 'For Sale',
    featured: true, tag: 'Exclusive',
    image: 'https://images.pexels.com/photos/8134847/pexels-photo-8134847.jpeg?auto=compress&cs=tinysrgb&w=1280',
  },
  {
    id: 'p4', title: 'Skyline Loft Residence', location: 'Chicago, Illinois',
    price: 3200000, beds: 3, baths: 3, area: 2800, type: 'Apartment', status: 'For Sale',
    featured: true,
    image: 'https://images.pexels.com/photos/8082324/pexels-photo-8082324.jpeg?auto=compress&cs=tinysrgb&w=1280',
  },
  {
    id: 'p5', title: 'Villa Serena', location: 'Miami, Florida',
    price: 6750000, beds: 5, baths: 6, area: 6400, type: 'Villa', status: 'For Sale',
    featured: true,
    image: 'https://images.pexels.com/photos/8143671/pexels-photo-8143671.jpeg?auto=compress&cs=tinysrgb&w=1280',
  },
  {
    id: 'p6', title: 'The Glasshouse Penthouse', location: 'San Francisco, California',
    price: 5400000, beds: 3, baths: 4, area: 3300, type: 'Penthouse', status: 'For Rent',
    featured: true,
    image: 'https://images.pexels.com/photos/7031712/pexels-photo-7031712.jpeg?auto=compress&cs=tinysrgb&w=1280',
  },
  {
    id: 'p7', title: 'Olive Grove Manor', location: 'Tuscany, Italy',
    price: 9200000, beds: 6, baths: 6, area: 7800, type: 'Villa', status: 'For Sale',
    image: 'https://images.pexels.com/photos/740587/pexels-photo-740587.jpeg?auto=compress&cs=tinysrgb&w=1280',
  },
  {
    id: 'p8', title: 'Harborfront Sky Suite', location: 'Singapore',
    price: 7100000, beds: 4, baths: 4, area: 3600, type: 'Apartment', status: 'New',
    image: 'https://images.pexels.com/photos/20348065/pexels-photo-20348065.png?auto=compress&cs=tinysrgb&w=1280',
  },
  {
    id: 'p9', title: 'Casa Bianca', location: 'Lake Como, Italy',
    price: 14200000, beds: 8, baths: 8, area: 10400, type: 'Villa', status: 'For Sale',
    image: 'https://images.pexels.com/photos/17174768/pexels-photo-17174768.jpeg?auto=compress&cs=tinysrgb&w=1280',
  },
  {
    id: 'p10', title: 'Atelier Loft No. 9', location: 'Paris, France',
    price: 4250000, beds: 3, baths: 3, area: 2400, type: 'Apartment', status: 'For Sale',
    image: 'https://images.pexels.com/photos/20111727/pexels-photo-20111727.jpeg?auto=compress&cs=tinysrgb&w=1280',
  },
  {
    id: 'p11', title: 'The Platinum Tower Office', location: 'Dubai, UAE',
    price: 3800000, beds: 0, baths: 4, area: 5200, type: 'Office', status: 'For Sale',
    image: 'https://images.pexels.com/photos/1497417/pexels-photo-1497417.jpeg?auto=compress&cs=tinysrgb&w=1280',
  },
  {
    id: 'p12', title: 'Riviera Garden Villa', location: 'Nice, France',
    price: 11000000, beds: 6, baths: 7, area: 9100, type: 'Villa', status: 'For Sale',
    image: 'https://images.pexels.com/photos/105933/pexels-photo-105933.jpeg?auto=compress&cs=tinysrgb&w=1280',
  },
];

export const latestListings: Property[] = [
  {
    id: 'l1', title: 'Bellevue Hill Estate', location: 'Sydney, Australia',
    price: 9800000, beds: 6, baths: 6, area: 7600, type: 'Villa', status: 'New',
    image: 'https://images.pexels.com/photos/7031600/pexels-photo-7031600.jpeg?auto=compress&cs=tinysrgb&w=1280',
  },
  {
    id: 'l2', title: 'The Onyx Residence', location: 'Los Angeles, California',
    price: 6200000, beds: 4, baths: 5, area: 4900, type: 'Villa', status: 'For Sale',
    image: 'https://images.pexels.com/photos/7031594/pexels-photo-7031594.jpeg?auto=compress&cs=tinysrgb&w=1280',
  },
  {
    id: 'l3', title: 'Quartier Penthouse', location: 'Monaco',
    price: 15500000, beds: 5, baths: 5, area: 4200, type: 'Penthouse', status: 'New',
    image: 'https://images.pexels.com/photos/27562206/pexels-photo-27562206.png?auto=compress&cs=tinysrgb&w=1280',
  },
  {
    id: 'l4', title: 'Garden Court Villa', location: 'Kyoto, Japan',
    price: 4600000, beds: 4, baths: 4, area: 3800, type: 'Villa', status: 'For Sale',
    image: 'https://images.pexels.com/photos/7031598/pexels-photo-7031598.jpeg?auto=compress&cs=tinysrgb&w=1280',
  },
  {
    id: 'l5', title: 'Marble Kitchen Townhouse', location: 'London, United Kingdom',
    price: 5300000, beds: 5, baths: 5, area: 4400, type: 'Apartment', status: 'New',
    image: 'https://images.pexels.com/photos/18285887/pexels-photo-18285887.jpeg?auto=compress&cs=tinysrgb&w=1280',
  },
  {
    id: 'l6', title: 'Skyline Executive Suite', location: 'Hong Kong',
    price: 7800000, beds: 4, baths: 4, area: 3500, type: 'Penthouse', status: 'For Rent',
    image: 'https://images.pexels.com/photos/7339157/pexels-photo-7339157.jpeg?auto=compress&cs=tinysrgb&w=1280',
  },
];

export type Agent = {
  id: string;
  name: string;
  role: string;
  experience: string;
  image: string;
  sales: string;
};

export const agents: Agent[] = [
  {
    id: 'a1', name: 'Isabella Moreau', role: 'Founding Partner', experience: '18 years',
    image: 'https://images.pexels.com/photos/38197025/pexels-photo-38197025.jpeg?auto=compress&cs=tinysrgb&w=900',
    sales: '$1.2B+ sold',
  },
  {
    id: 'a2', name: 'Alexander Whitfield', role: 'Head of Private Clients', experience: '14 years',
    image: 'https://images.pexels.com/photos/10816007/pexels-photo-10816007.jpeg?auto=compress&cs=tinysrgb&w=900',
    sales: '$840M+ sold',
  },
  {
    id: 'a3', name: 'Sebastian Cole', role: 'Senior Estate Advisor', experience: '11 years',
    image: 'https://images.pexels.com/photos/13111213/pexels-photo-13111213.jpeg?auto=compress&cs=tinysrgb&w=900',
    sales: '$620M+ sold',
  },
  {
    id: 'a4', name: 'Julian Reyes', role: 'International Director', experience: '16 years',
    image: 'https://images.pexels.com/photos/10417388/pexels-photo-10417388.jpeg?auto=compress&cs=tinysrgb&w=900',
    sales: '$970M+ sold',
  },
];

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    quote: 'Maison Noir represented our family estate with extraordinary discretion and taste. The sale closed above asking in under three weeks — a flawless experience from first viewing to handover.',
    name: 'Charlotte & Edward Hayes', role: 'Private Sellers, Bel-Air', rating: 5,
  },
  {
    id: 't2',
    quote: 'As an international buyer, I needed an advisor who understood both the market and the nuance of a cross-border acquisition. They delivered a portfolio that exceeded every brief.',
    name: 'Dr. Amir Khoury', role: 'Buyer, London & Dubai', rating: 5,
  },
  {
    id: 't3',
    quote: 'The level of curation is unmatched. Every property they presented felt hand-selected for us. We have now purchased three residences through Maison Noir and would not consider anyone else.',
    name: 'The Lindqvist Family', role: 'Repeat Clients, Stockholm', rating: 5,
  },
  {
    id: 't4',
    quote: 'From the architectural photography to the private viewings, every detail was considered. They sold our penthouse for a record price per square foot in the building\'s history.',
    name: 'Marcus Tan', role: 'Seller, Singapore', rating: 5,
  },
];

export type BlogPost = {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
};

export const blogPosts: BlogPost[] = [
  {
    id: 'b1',
    title: 'The 2026 Global Luxury Property Index: Where Capital Is Flowing',
    excerpt: 'Our annual report tracks the ten markets seeing the sharpest appreciation in prime residential real estate this year.',
    category: 'Market Report', date: 'Aug 2, 2026', readTime: '8 min',
    image: 'https://images.pexels.com/photos/15478300/pexels-photo-15478300.jpeg?auto=compress&cs=tinysrgb&w=1280',
  },
  {
    id: 'b2',
    title: 'Designing for Discretion: The Architecture of Modern Privacy',
    excerpt: 'How today\'s leading architects are reimagining the luxury home around light, landscape, and absolute seclusion.',
    category: 'Architecture', date: 'Jul 21, 2026', readTime: '6 min',
    image: 'https://images.pexels.com/photos/7031594/pexels-photo-7031594.jpeg?auto=compress&cs=tinysrgb&w=1280',
  },
  {
    id: 'b3',
    title: 'A Buyer\'s Guide to Cross-Border Estate Acquisition',
    excerpt: 'From tax structuring to title insurance, the essential checklist for purchasing property across international jurisdictions.',
    category: 'Guides', date: 'Jul 8, 2026', readTime: '11 min',
    image: 'https://images.pexels.com/photos/8470844/pexels-photo-8470844.jpeg?auto=compress&cs=tinysrgb&w=1280',
  },
];

export type Category = {
  id: string;
  name: string;
  count: number;
  image: string;
  icon: string;
};

export const categories: Category[] = [
  { id: 'c1', name: 'Villas', count: 184, icon: 'home', image: 'https://images.pexels.com/photos/8134847/pexels-photo-8134847.jpeg?auto=compress&cs=tinysrgb&w=900' },
  { id: 'c2', name: 'Apartments', count: 312, icon: 'building', image: 'https://images.pexels.com/photos/7377669/pexels-photo-7377669.jpeg?auto=compress&cs=tinysrgb&w=900' },
  { id: 'c3', name: 'Commercial', count: 96, icon: 'store', image: 'https://images.pexels.com/photos/946310/pexels-photo-946310.jpeg?auto=compress&cs=tinysrgb&w=900' },
  { id: 'c4', name: 'Luxury Homes', count: 147, icon: 'crown', image: 'https://images.pexels.com/photos/8134745/pexels-photo-8134745.jpeg?auto=compress&cs=tinysrgb&w=900' },
  { id: 'c5', name: 'Office Spaces', count: 78, icon: 'briefcase', image: 'https://images.pexels.com/photos/358549/pexels-photo-358549.jpeg?auto=compress&cs=tinysrgb&w=900' },
  { id: 'c6', name: 'Land', count: 54, icon: 'trees', image: 'https://images.pexels.com/photos/740587/pexels-photo-740587.jpeg?auto=compress&cs=tinysrgb&w=900' },
];

export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: 'How does Maison Noir value a luxury property?',
    a: 'Each valuation blends comparable sales analysis, architectural and land assessment, and current demand from our private buyer network. We provide a detailed written valuation within five business days of inspection.',
  },
  {
    q: 'Do you represent international buyers and sellers?',
    a: 'Yes. Our advisors are licensed across North America, Europe, the Middle East, and Asia-Pacific, and we coordinate cross-border transactions including tax structuring, currency, and legal introductions.',
  },
  {
    q: 'What is your approach to discretion and privacy?',
    a: 'Off-market listings, NDA-protected viewings, and private client portfolios are central to our practice. Many of our most significant transactions never appear on any public portal.',
  },
  {
    q: 'How are commissions and fees structured?',
    a: 'Seller commissions are negotiated transparently at listing and are contingent on sale. Buyer advisory is typically included within the transaction. Full terms are documented before any engagement begins.',
  },
  {
    q: 'Can you assist with post-purchase property management?',
    a: 'We offer a dedicated concierge service covering staffing, maintenance, interior staging, and seasonal management through a vetted partner network in every market we serve.',
  },
];

export const stats = [
  { label: 'Happy Clients', value: 2400, suffix: '+' },
  { label: 'Properties Sold', value: 1850, suffix: '+' },
  { label: 'Cities Covered', value: 42, suffix: '' },
  { label: 'Years Experience', value: 26, suffix: '' },
];
