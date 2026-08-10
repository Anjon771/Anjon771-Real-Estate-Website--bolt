import { Linkedin, Twitter, Instagram, Mail, ArrowUpRight } from 'lucide-react';
import { agents } from '@/data';
import { Reveal, Button } from '@/components/ui';

export function Agents() {
  return (
    <section id="agents" className="relative scroll-mt-24 py-24">
      <div className="container-lux">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow justify-center">Meet The Team</span>
          <h2 className="mt-4 font-display text-display-lg font-medium text-navy-900 text-balance">
            Advisors of uncommon caliber
          </h2>
          <p className="mt-4 text-ink-soft leading-relaxed">
            Our people are the reason clients return to us, generation after generation.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {agents.map((a, i) => (
            <Reveal key={a.id} delay={i * 90}>
              <article className="group relative overflow-hidden rounded-3xl border border-navy-100 bg-white shadow-soft transition-all duration-500 ease-premium hover:-translate-y-2 hover:shadow-lift">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={a.image}
                    alt={a.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[900ms] ease-premium group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
                  {/* Social icons */}
                  <div className="absolute right-4 top-4 flex flex-col gap-2 opacity-0 transition-all duration-300 group-hover:opacity-100">
                    {[Linkedin, Twitter, Instagram].map((Icon, k) => (
                      <span key={k} className="grid h-9 w-9 place-items-center rounded-full bg-white/85 backdrop-blur text-navy-800 transition-colors hover:bg-gold-500 hover:text-navy-900">
                        <Icon size={15} />
                      </span>
                    ))}
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <p className="text-xs font-semibold uppercase tracking-wider text-gold-300">{a.sales}</p>
                    <h3 className="mt-1 font-display text-xl">{a.name}</h3>
                    <p className="text-sm text-cream-100/85">{a.role}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4">
                  <span className="text-sm text-ink-muted">{a.experience} experience</span>
                  <Button variant="ghost" size="sm" onClick={() => (window.location.hash = '#contact')}>
                    <Mail size={14} /> Contact
                  </Button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
