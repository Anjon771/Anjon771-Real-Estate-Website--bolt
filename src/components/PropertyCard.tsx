import { useState } from 'react';
import { Bed, Bath, Maximize, Heart, Eye, ArrowUpRight, MapPin } from 'lucide-react';
import { type Property } from '@/data';
import { Badge } from '@/components/ui/Badge';

function formatPrice(p: number) {
  if (p >= 1_000_000) return `$${(p / 1_000_000).toFixed(p % 1_000_000 === 0 ? 0 : 2)}M`;
  return `$${p.toLocaleString('en-US')}`;
}

type Props = {
  property: Property;
  onQuickView?: (p: Property) => void;
  index?: number;
};

export function PropertyCard({ property, onQuickView, index = 0 }: Props) {
  const [saved, setSaved] = useState(false);

  return (
    <article
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-navy-100 bg-white shadow-soft transition-all duration-500 ease-premium hover:-translate-y-2 hover:shadow-lift"
      style={{ animation: 'fade-up 0.6s cubic-bezier(0.22,1,0.36,1) both', animationDelay: `${index * 90}ms` }}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[900ms] ease-premium group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/40 via-transparent to-transparent opacity-60" />

        {/* Top row */}
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4">
          <Badge tone={property.status === 'New' ? 'gold' : 'light'}>
            {property.status}
          </Badge>
          <button
            onClick={() => setSaved((s) => !s)}
            aria-label={saved ? 'Remove from favorites' : 'Save to favorites'}
            className="grid h-9 w-9 place-items-center rounded-full bg-white/85 backdrop-blur transition-all hover:scale-110 hover:bg-white"
          >
            <Heart size={16} className={saved ? 'fill-rose-500 text-rose-500' : 'text-navy-700'} />
          </button>
        </div>

        {property.tag && (
          <div className="absolute left-4 bottom-4">
            <Badge tone="navy">{property.tag}</Badge>
          </div>
        )}

        {/* Quick view overlay */}
        <div className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-center gap-2 p-4 transition-transform duration-500 ease-premium group-hover:translate-y-0">
          <button
            onClick={() => onQuickView?.(property)}
            className="inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-xs font-semibold text-navy-800 shadow-soft backdrop-blur transition-colors hover:bg-navy-800 hover:text-white"
          >
            <Eye size={14} /> Quick View
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-xl leading-tight text-navy-900">{property.title}</h3>
            <p className="mt-1 flex items-center gap-1 text-sm text-ink-muted">
              <MapPin size={13} className="text-gold-500" /> {property.location}
            </p>
          </div>
          <span className="font-display text-lg font-semibold text-navy-800 whitespace-nowrap">
            {formatPrice(property.price)}
          </span>
        </div>

        <div className="mt-4 flex items-center gap-4 border-t border-navy-100 pt-4 text-sm text-ink-soft">
          <span className="inline-flex items-center gap-1.5"><Bed size={15} className="text-navy-400" /> {property.beds || 'Studio'}</span>
          <span className="inline-flex items-center gap-1.5"><Bath size={15} className="text-navy-400" /> {property.baths}</span>
          <span className="inline-flex items-center gap-1.5"><Maximize size={15} className="text-navy-400" /> {property.area.toLocaleString()} ft²</span>
        </div>

        <div className="mt-5 flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-wider text-navy-400">{property.type}</span>
          <button
            onClick={() => onQuickView?.(property)}
            className="inline-flex items-center gap-1 text-sm font-semibold text-navy-800 transition-colors hover:text-gold-600"
          >
            View Details <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </article>
  );
}
