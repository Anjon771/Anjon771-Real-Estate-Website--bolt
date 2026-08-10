import { useEffect, useState } from 'react';
import { Menu, X, Phone, Building2 } from 'lucide-react';
import { Button } from '@/components/ui';

const links = [
  { label: 'Properties', href: '#featured' },
  { label: 'Categories', href: '#categories' },
  { label: 'About', href: '#about' },
  { label: 'Agents', href: '#agents' },
  { label: 'Journal', href: '#blog' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-premium ${
        scrolled ? 'glass shadow-nav py-3' : 'bg-transparent py-5'
      }`}
    >
      <nav className="container-lux flex items-center justify-between">
        {/* Logo */}
        <a href="#top" className="flex items-center gap-2.5">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-navy-800 text-gold-400 shadow-soft">
            <Building2 size={20} />
          </span>
          <span className="flex flex-col leading-none">
            <span className={`font-display text-xl font-semibold tracking-tight transition-colors ${scrolled ? 'text-navy-900' : 'text-white'}`}>
              Maison Noir
            </span>
            <span className={`text-[10px] uppercase tracking-[0.28em] transition-colors ${scrolled ? 'text-gold-600' : 'text-gold-300'}`}>
              Luxury Estates
            </span>
          </span>
        </a>

        {/* Desktop nav */}
        <div className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`link-underline text-sm font-medium transition-colors ${
                scrolled ? 'text-navy-700 hover:text-navy-900' : 'text-white/90 hover:text-white'
              }`}
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a href="tel:+18005551234" className={`flex items-center gap-2 text-sm font-medium transition-colors ${scrolled ? 'text-navy-700' : 'text-white/90'}`}>
            <Phone size={15} className="text-gold-500" /> +1 800 555 1234
          </a>
          <Button variant="gold" size="sm" onClick={() => (window.location.hash = '#contact')}>
            Book Consultation
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          className={`grid h-10 w-10 place-items-center rounded-xl lg:hidden ${scrolled ? 'text-navy-800' : 'text-white'}`}
        >
          <Menu size={22} />
        </button>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-navy-950/40 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div
            className="absolute right-0 top-0 flex h-full w-[82%] max-w-sm flex-col bg-white p-6 shadow-lift"
            style={{ animation: 'fade-up 0.35s ease both' }}
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-xl text-navy-900">Menu</span>
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="grid h-9 w-9 place-items-center rounded-full text-navy-600 hover:bg-navy-50">
                <X size={20} />
              </button>
            </div>
            <div className="mt-8 flex flex-col gap-1">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-base font-medium text-navy-700 transition-colors hover:bg-navy-50"
                >
                  {l.label}
                </a>
              ))}
            </div>
            <div className="mt-auto flex flex-col gap-3 pt-6">
              <a href="tel:+18005551234" className="flex items-center gap-2 text-sm font-medium text-navy-700">
                <Phone size={15} className="text-gold-500" /> +1 800 555 1234
              </a>
              <Button variant="primary" size="md" onClick={() => { setOpen(false); window.location.hash = '#contact'; }}>
                Book Consultation
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
