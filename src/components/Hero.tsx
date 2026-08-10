import { useState } from 'react';
import { MapPin, Home, BedDouble, DollarSign, Search, ChevronDown, Star } from 'lucide-react';
import { Button, Select } from '@/components/ui';
import { IMAGES } from '@/data';
import { useScrollProgress } from '@/hooks';

const locations = ['Any Location', 'Malibu', 'Manhattan', 'Miami', 'Beverly Hills', 'London', 'Dubai', 'Singapore'];
const types = ['Any Type', 'Villa', 'Apartment', 'Penthouse', 'Commercial', 'Office', 'Land'];
const bedrooms = ['Any Beds', '1+', '2+', '3+', '4+', '5+'];
const prices = ['Any Price', '$1M - $3M', '$3M - $5M', '$5M - $10M', '$10M - $20M', '$20M+'];

export function Hero() {
  const progress = useScrollProgress();
  const [loc, setLoc] = useState('Any Location');
  const [type, setType] = useState('Any Type');
  const [beds, setBeds] = useState('Any Beds');
  const [price, setPrice] = useState('Any Price');

  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden">
      {/* Parallax background */}
      <div
        className="absolute inset-0"
        style={{ transform: `scale(1.08) translateY(${progress * 120}px)` }}
      >
        <img src={IMAGES.hero} alt="Luxury villa" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/70 via-navy-950/40 to-navy-950/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="container-lux relative z-10 flex min-h-[100svh] flex-col justify-center pt-28 pb-44">
        <div className="max-w-3xl">
          <div className="eyebrow text-gold-300" style={{ animation: 'fade-up 0.6s ease both' }}>
            <span className="text-gold-300">Est. 2000 · Worldwide Private Estates</span>
          </div>
          <h1
            className="mt-6 font-display text-display-xl font-medium text-white text-balance"
            style={{ animation: 'fade-up 0.7s ease 0.1s both' }}
          >
            Where extraordinary
            <br />
            <span className="italic text-gold-300">residences</span> find their owners.
          </h1>
          <p
            className="mt-6 max-w-xl text-lg leading-relaxed text-cream-100/90"
            style={{ animation: 'fade-up 0.7s ease 0.2s both' }}
          >
            For two decades, Maison Noir has curated the world's most exceptional villas,
            penthouses, and private estates — connecting discerning owners with homes of
            architectural and enduring distinction.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4" style={{ animation: 'fade-up 0.7s ease 0.3s both' }}>
            <Button variant="gold" size="lg" onClick={() => (window.location.hash = '#featured')}>
              Explore Properties
            </Button>
            <Button variant="outline" size="lg" className="border-white/30 bg-white/10 text-white hover:bg-white hover:text-navy-900" onClick={() => (window.location.hash = '#contact')}>
              Book Consultation
            </Button>
          </div>

          {/* Rating row */}
          <div className="mt-10 flex items-center gap-4 text-cream-100/80" style={{ animation: 'fade-up 0.7s ease 0.4s both' }}>
            <div className="flex -space-x-3">
              {agentsAvatars.map((src, i) => (
                <img key={i} src={src} alt="" className="h-9 w-9 rounded-full border-2 border-white object-cover" />
              ))}
            </div>
            <div className="text-sm">
              <div className="flex items-center gap-1 text-gold-300">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={13} className="fill-gold-300" />)}
              </div>
              <span className="text-cream-100/70">Trusted by 2,400+ private clients</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating search card */}
      <div className="absolute inset-x-0 bottom-0 z-20 translate-y-1/2">
        <div className="container-lux">
          <div
            className="glass rounded-3xl p-5 shadow-lift sm:p-7"
            style={{ animation: 'fade-up 0.8s ease 0.5s both' }}
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:items-end">
              <Select label="Location" value={loc} onChange={setLoc} options={locations} icon={<MapPin size={14} />} />
              <Select label="Property Type" value={type} onChange={setType} options={types} icon={<Home size={14} />} />
              <Select label="Bedrooms" value={beds} onChange={setBeds} options={bedrooms} icon={<BedDouble size={14} />} />
              <Select label="Price Range" value={price} onChange={setPrice} options={prices} icon={<DollarSign size={14} />} />
            </div>
            <div className="mt-5 flex flex-col items-center justify-between gap-4 sm:flex-row">
              <button className="flex items-center gap-2 text-sm font-medium text-navy-600 transition-colors hover:text-navy-900">
                Advanced filters <ChevronDown size={14} />
              </button>
              <Button variant="primary" size="md" className="w-full sm:w-auto" onClick={() => (window.location.hash = '#featured')}>
                <Search size={16} /> Search Homes
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const agentsAvatars = [
  'https://images.pexels.com/photos/38197025/pexels-photo-38197025.jpeg?auto=compress&cs=tinysrgb&w=80',
  'https://images.pexels.com/photos/10816007/pexels-photo-10816007.jpeg?auto=compress&cs=tinysrgb&w=80',
  'https://images.pexels.com/photos/13111213/pexels-photo-13111213.jpeg?auto=compress&cs=tinysrgb&w=80',
  'https://images.pexels.com/photos/10417388/pexels-photo-10417388.jpeg?auto=compress&cs=tinysrgb&w=80',
];
