import { useState } from 'react';
import { Bed, Bath, Maximize, MapPin, X, Calendar, ArrowRight } from 'lucide-react';
import { properties, type Property } from '@/data';
import { PropertyCard } from '@/components/PropertyCard';
import { Reveal, Button, Modal } from '@/components/ui';

function formatPrice(p: number) {
  if (p >= 1_000_000) return `$${(p / 1_000_000).toFixed(p % 1_000_000 === 0 ? 0 : 2)}M`;
  return `$${p.toLocaleString('en-US')}`;
}

export function FeaturedProperties() {
  const featured = properties.filter((p) => p.featured).slice(0, 6);
  const [quickView, setQuickView] = useState<Property | null>(null);

  return (
    <section id="featured" className="relative scroll-mt-24 pt-52 pb-24">
      <div className="container-lux">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <Reveal className="max-w-xl">
            <span className="eyebrow">Featured Listings</span>
            <h2 className="mt-4 font-display text-display-lg font-medium text-navy-900 text-balance">
              Residences of rare distinction
            </h2>
            <p className="mt-4 text-ink-soft leading-relaxed">
              A curated selection from our private portfolio — each property chosen for its
              architecture, location, and the life it makes possible.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <Button variant="outline" size="md" onClick={() => (window.location.hash = '#listings')}>
              View All Properties <ArrowRight size={16} />
            </Button>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <PropertyCard key={p.id} property={p} index={i} onQuickView={setQuickView} />
          ))}
        </div>
      </div>

      {/* Quick view modal */}
      <Modal open={!!quickView} onClose={() => setQuickView(null)} title={quickView?.title} maxWidth="max-w-3xl">
        {quickView && (
          <div>
            <div className="relative aspect-[16/10] overflow-hidden">
              <img src={quickView.image} alt={quickView.title} className="h-full w-full object-cover" />
              <div className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-navy-800">
                {quickView.status}
              </div>
            </div>
            <div className="p-6">
              <p className="flex items-center gap-1.5 text-ink-muted"><MapPin size={14} className="text-gold-500" /> {quickView.location}</p>
              <div className="mt-4 grid grid-cols-3 gap-4">
                <Stat icon={<Bed size={18} />} label="Bedrooms" value={`${quickView.beds || 'Studio'}`} />
                <Stat icon={<Bath size={18} />} label="Bathrooms" value={`${quickView.baths}`} />
                <Stat icon={<Maximize size={18} />} label="Area" value={`${quickView.area.toLocaleString()} ft²`} />
              </div>
              <div className="mt-6 flex items-center justify-between rounded-2xl bg-navy-50 p-4">
                <div>
                  <p className="text-xs uppercase tracking-wider text-navy-400">List Price</p>
                  <p className="font-display text-3xl font-semibold text-navy-900">{formatPrice(quickView.price)}</p>
                </div>
                <Button variant="primary" size="md" onClick={() => (window.location.hash = '#contact')}>
                  <Calendar size={15} /> Request Viewing
                </Button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-navy-100 p-4 text-center">
      <span className="mx-auto mb-2 grid h-10 w-10 place-items-center rounded-full bg-navy-50 text-navy-700">{icon}</span>
      <p className="text-xs uppercase tracking-wider text-navy-400">{label}</p>
      <p className="mt-0.5 font-semibold text-navy-900">{value}</p>
    </div>
  );
}
