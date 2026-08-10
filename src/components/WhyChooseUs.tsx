import { ShieldCheck, UserCheck, BadgeDollarSign, Lock, Headphones, FileCheck2 } from 'lucide-react';
import { Reveal } from '@/components/ui';

const features = [
  { icon: ShieldCheck, title: 'Verified Listings', desc: 'Every property is inspected and title-verified before it reaches our clients.' },
  { icon: UserCheck, title: 'Trusted Agents', desc: 'Advisors with an average of 14 years in prime residential markets.' },
  { icon: BadgeDollarSign, title: 'Best Market Price', desc: 'Data-driven valuations that consistently close at or above asking.' },
  { icon: Lock, title: 'Secure Transactions', desc: 'Escrow-protected, fully compliant cross-border deal structuring.' },
  { icon: Headphones, title: '24/7 Support', desc: 'A dedicated concierge for every client, in every time zone, always.' },
  { icon: FileCheck2, title: 'Fast Documentation', desc: 'Streamlined legal and title workflows handled end-to-end by our team.' },
];

export function WhyChooseUs() {
  return (
    <section className="relative py-24">
      <div className="container-lux">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow justify-center">Why Maison Noir</span>
          <h2 className="mt-4 font-display text-display-lg font-medium text-navy-900 text-balance">
            A standard above the rest
          </h2>
          <p className="mt-4 text-ink-soft leading-relaxed">
            Six commitments that define every transaction we represent — and every
            relationship we are trusted to keep.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 80}>
              <div className="group h-full rounded-3xl border border-navy-100 bg-white p-7 shadow-soft transition-all duration-500 ease-premium hover:-translate-y-1.5 hover:shadow-lift">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-navy-50 text-navy-800 transition-all duration-500 group-hover:bg-navy-800 group-hover:text-gold-400">
                  <f.icon size={24} />
                </span>
                <h3 className="mt-5 font-display text-xl text-navy-900">{f.title}</h3>
                <p className="mt-2 text-ink-soft leading-relaxed">{f.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
