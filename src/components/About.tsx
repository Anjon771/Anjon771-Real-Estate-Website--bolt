import { Award, Target, Eye, ArrowRight } from 'lucide-react';
import { IMAGES } from '@/data';
import { Reveal, Button, useCountUp } from '@/components/ui';
import { useInView } from '@/hooks';

const achievements = [
  { label: 'Years of Excellence', value: 26, suffix: '' },
  { label: 'Awards Won', value: 38, suffix: '' },
  { label: 'Global Offices', value: 12, suffix: '' },
  { label: 'Client Retention', value: 96, suffix: '%' },
];

export function About() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section id="about" className="relative scroll-mt-24 overflow-hidden py-24">
      <div className="container-lux">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Image side */}
          <Reveal className="relative">
            <div className="relative overflow-hidden rounded-3xl shadow-lift">
              <img src={IMAGES.aboutOffice} alt="Maison Noir advisors" className="aspect-[4/3] w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/30 to-transparent" />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-8 -right-4 hidden w-64 rounded-2xl bg-white p-5 shadow-lift sm:block lg:-right-8 animate-float-slow">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-gold-500 text-navy-900">
                  <Award size={22} />
                </span>
                <div>
                  <p className="font-display text-2xl font-semibold text-navy-900">Top 1%</p>
                  <p className="text-xs text-ink-muted">of agencies worldwide</p>
                </div>
              </div>
            </div>
            {/* Decorative frame */}
            <div className="absolute -left-6 -top-6 -z-10 h-32 w-32 rounded-3xl border border-gold-300/50" />
          </Reveal>

          {/* Text side */}
          <div>
            <Reveal>
              <span className="eyebrow">About Maison Noir</span>
              <h2 className="mt-4 font-display text-display-lg font-medium text-navy-900 text-balance">
                Two decades of representing the world's finest addresses
              </h2>
              <p className="mt-5 text-ink-soft leading-relaxed">
                Founded in 2000, Maison Noir is a privately held luxury real estate firm
                representing exceptional residences across 42 cities. We combine the
                discretion of a private client office with the reach of a global network.
              </p>
            </Reveal>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {[
                { icon: Target, title: 'Our Mission', text: 'To represent every home as if it were our own — with integrity, taste, and total commitment.' },
                { icon: Eye, title: 'Our Vision', text: 'To be the most trusted name in luxury real estate, on every continent we serve.' },
                { icon: Award, title: 'Our Experience', text: 'A team of 60+ advisors with a combined century of prime-market expertise.' },
              ].map((b, i) => (
                <Reveal key={b.title} delay={i * 100}>
                  <div className="h-full rounded-2xl border border-navy-100 bg-cream-50 p-5">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-navy-800 text-gold-400">
                      <b.icon size={18} />
                    </span>
                    <h3 className="mt-3 font-display text-lg text-navy-900">{b.title}</h3>
                    <p className="mt-1.5 text-sm text-ink-soft leading-relaxed">{b.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Achievements */}
            <div ref={ref} className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {achievements.map((a, i) => (
                <Reveal key={a.label} delay={i * 80}>
                  <Counter value={a.value} suffix={a.suffix} active={inView} label={a.label} />
                </Reveal>
              ))}
            </div>

            <Reveal delay={200} className="mt-9">
              <Button variant="primary" size="md" onClick={() => (window.location.hash = '#contact')}>
                Work With Us <ArrowRight size={16} />
              </Button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Counter({ value, suffix, active, label }: { value: number; suffix: string; active: boolean; label: string }) {
  const n = useCountUp(value, active);
  return (
    <div>
      <p className="font-display text-4xl font-semibold text-navy-900">
        {n}{suffix}
      </p>
      <p className="mt-1 text-sm text-ink-muted">{label}</p>
    </div>
  );
}
