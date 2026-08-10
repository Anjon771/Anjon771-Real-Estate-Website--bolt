import { useState } from 'react';
import { Bed, Bath, Maximize, MapPin, Calendar, ArrowRight } from 'lucide-react';
import { latestListings, type Property } from '@/data';
import { PropertyCard } from '@/components/PropertyCard';
import { Reveal, Tabs, useTabs, Button, Modal } from '@/components/ui';

const tabs = [
  { id: 'all', label: 'All' },
  { id: 'Villa', label: 'Villas' },
  { id: 'Penthouse', label: 'Penthouses' },
  { id: 'Apartment', label: 'Apartments' },
];

function formatPrice(p: number) {
  if (p >= 1_000_000) return `$${(p / 1_000_000).toFixed(p % 1_000_000 === 0 ? 0 : 2)}M`;
  return `$${p.toLocaleString('en-US')}`;
}

export function LatestListings() {
  const { active, setActive } = useTabs<string>('all');
  const [quickView, setQuickView] = useState<Property | null>(null);

  const filtered = active === 'all' ? latestListings : latestListings.filter((p) => p.type === active);

  return (
    <section id="listings" className="relative scroll-mt-24 bg-cream-50 bg-grain py-24">
      <div className="container-lux">
        <div className="flex flex-col items-center gap-8 text-center">
          <Reveal>
            <span className="eyebrow justify-center">Just Listed</span>
            <h2 className="mt-4 font-display text-display-lg font-medium text-navy-900 text-balance">
              The newest additions to our portfolio
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <Tabs tabs={tabs} active={active} onChange={setActive} />
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, i) => (
            <PropertyCard key={p.id} property={p} index={i} onQuickView={setQuickView} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-12 text-center text-ink-muted">No listings in this category yet — check back soon.</p>
        )}

        <Reveal className="mt-12 text-center">
          <Button variant="outline" size="md" onClick={() => (window.location.hash = '#featured')}>
            Browse All Properties <ArrowRight size={16} />
          </Button>
        </Reveal>
      </div>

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
