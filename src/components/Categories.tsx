import { Home, Building2, Store, Crown, Briefcase, Trees, ArrowUpRight } from 'lucide-react';
import { categories } from '@/data';
import { Reveal } from '@/components/ui';

const iconMap: Record<string, React.ComponentType<{ size?: number | string }>> = {
  home: Home, building: Building2, store: Store, crown: Crown, briefcase: Briefcase, trees: Trees,
};

export function Categories() {
  return (
    <section id="categories" className="relative scroll-mt-24 py-24">
      <div className="container-lux">
        <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <span className="eyebrow">Browse by Category</span>
            <h2 className="mt-4 font-display text-display-lg font-medium text-navy-900 text-balance">
              Find your address of distinction
            </h2>
          </div>
          <p className="max-w-sm text-ink-soft">
            From waterfront villas to landmark commercial floors, explore our collections
            by the kind of space you are seeking.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => {
            const Icon = iconMap[c.icon] ?? Home;
            return (
              <Reveal key={c.id} delay={i * 70}>
                <a
                  href="#featured"
                  className="group relative block aspect-[4/3] overflow-hidden rounded-3xl"
                >
                  <img
                    src={c.image}
                    alt={c.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[900ms] ease-premium group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/20 to-transparent" />
                  <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                    <span className="mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-white/15 backdrop-blur transition-colors group-hover:bg-gold-500 group-hover:text-navy-900">
                      <Icon size={22} />
                    </span>
                    <div className="flex items-end justify-between">
                      <div>
                        <h3 className="font-display text-2xl">{c.name}</h3>
                        <p className="text-sm text-cream-100/80">{c.count} listings</p>
                      </div>
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-white/15 backdrop-blur transition-all group-hover:bg-gold-500 group-hover:text-navy-900">
                        <ArrowUpRight size={18} />
                      </span>
                    </div>
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
