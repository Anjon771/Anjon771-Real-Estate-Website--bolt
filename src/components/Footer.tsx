import { Building2, Linkedin, Twitter, Instagram, Facebook, Send, ArrowRight } from 'lucide-react';
import { useState } from 'react';

const quickLinks = [
  { label: 'Properties', href: '#featured' },
  { label: 'Categories', href: '#categories' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Agents', href: '#agents' },
  { label: 'Journal', href: '#blog' },
  { label: 'Contact', href: '#contact' },
];

const services = [
  'Luxury Sales',
  'Property Valuation',
  'Private Acquisitions',
  'Estate Management',
  'Concierge Services',
  'Market Advisory',
];

export function Footer() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setDone(true);
    setEmail('');
    setTimeout(() => setDone(false), 3500);
  };

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-cream-100">
      <div className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[600px] -translate-x-1/2 rounded-full bg-gold-500/5 blur-3xl" />

      <div className="container-lux relative pt-20 pb-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-4">
          {/* Brand + newsletter */}
          <div className="lg:col-span-1">
            <a href="#top" className="flex items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-gold-400">
                <Building2 size={20} />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-xl font-semibold text-white">Maison Noir</span>
                <span className="text-[10px] uppercase tracking-[0.28em] text-gold-300">Luxury Estates</span>
              </span>
            </a>
            <p className="mt-5 text-sm leading-relaxed text-cream-100/70">
              Curating the world's most exceptional residences since 2000. Discretion,
              taste, and results — on every continent we serve.
            </p>
            <div className="mt-6 flex gap-3">
              {[Linkedin, Twitter, Instagram, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-cream-100/80 transition-all hover:bg-gold-500 hover:text-navy-950 hover:border-gold-500"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-display text-lg text-white">Quick Links</h3>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-cream-100/70 transition-colors hover:text-gold-300">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display text-lg text-white">Services</h3>
            <ul className="mt-5 space-y-3">
              {services.map((s) => (
                <li key={s}>
                  <a href="#contact" className="text-sm text-cream-100/70 transition-colors hover:text-gold-300">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-display text-lg text-white">Private Newsletter</h3>
            <p className="mt-5 text-sm text-cream-100/70">
              Receive off-market listings and market reports before anyone else.
            </p>
            <form onSubmit={subscribe} className="mt-5">
              <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 p-1.5 pl-4">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="w-full bg-transparent text-sm text-white placeholder:text-cream-100/50 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gold-500 text-navy-950 transition-colors hover:bg-gold-400"
                >
                  {done ? <ArrowRight size={16} /> : <Send size={14} />}
                </button>
              </div>
              {done && <p className="mt-2 text-xs text-gold-300">You're on the list. Welcome to the inner circle.</p>}
            </form>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-cream-100/60 sm:flex-row">
          <p>© {new Date().getFullYear()} Maison Noir Luxury Estates. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="transition-colors hover:text-gold-300">Privacy</a>
            <a href="#" className="transition-colors hover:text-gold-300">Terms</a>
            <a href="#" className="transition-colors hover:text-gold-300">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
