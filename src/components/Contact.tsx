import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';
import { IMAGES } from '@/data';
import { Reveal, Input, Button } from '@/components/ui';

export function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setForm({ name: '', email: '', phone: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="relative scroll-mt-24 py-24">
      <div className="container-lux">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow justify-center">Get In Touch</span>
          <h2 className="mt-4 font-display text-display-lg font-medium text-navy-900 text-balance">
            Let's find your next address
          </h2>
          <p className="mt-4 text-ink-soft leading-relaxed">
            Tell us about what you're looking for. An advisor will respond within one business day.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Form */}
          <Reveal>
            <form onSubmit={handleSubmit} className="rounded-3xl border border-navy-100 bg-white p-7 shadow-soft sm:p-9">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Input label="Full Name" placeholder="Your name" value={form.name} onChange={(v) => setForm((f) => ({ ...f, name: v }))} required />
                <Input label="Email" type="email" placeholder="you@email.com" value={form.email} onChange={(v) => setForm((f) => ({ ...f, email: v }))} required />
              </div>
              <div className="mt-5">
                <Input label="Phone" type="tel" placeholder="+1 (555) 000-0000" value={form.phone} onChange={(v) => setForm((f) => ({ ...f, phone: v }))} />
              </div>
              <div className="mt-5">
                <Input label="Message" textarea placeholder="Tell us about your ideal property..." value={form.message} onChange={(v) => setForm((f) => ({ ...f, message: v }))} required />
              </div>
              <div className="mt-7">
                <Button variant="primary" size="md" type="submit" className="w-full sm:w-auto">
                  {sent ? <><CheckCircle2 size={16} /> Message Sent</> : <><Send size={15} /> Send Message</>}
                </Button>
                {sent && <p className="mt-3 text-sm text-emerald-600">Thank you — an advisor will be in touch shortly.</p>}
              </div>
            </form>
          </Reveal>

          {/* Info + Map */}
          <Reveal delay={120}>
            <div className="flex h-full flex-col gap-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <InfoCard icon={<MapPin size={18} />} title="Office" lines={['1 Rodeo Drive', 'Beverly Hills, CA 90210']} />
                <InfoCard icon={<Phone size={18} />} title="Phone" lines={['+1 800 555 1234', '+1 310 555 5678']} />
                <InfoCard icon={<Mail size={18} />} title="Email" lines={['private@maisonnoir.com', 'press@maisonnoir.com']} />
                <InfoCard icon={<Clock size={18} />} title="Hours" lines={['Mon–Fri: 8am–8pm', 'Sat–Sun: by appointment']} />
              </div>

              {/* Map placeholder */}
              <div className="relative flex-1 overflow-hidden rounded-3xl border border-navy-100 shadow-soft min-h-[260px]">
                <img src={IMAGES.map} alt="City map" className="h-full w-full object-cover opacity-90" />
                <div className="absolute inset-0 bg-navy-950/20" />
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-gold-500 text-navy-900 shadow-glow">
                    <MapPin size={20} />
                  </span>
                  <span className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-gold-500/40" />
                </div>
                <div className="absolute bottom-4 left-4 rounded-2xl bg-white/90 px-4 py-3 backdrop-blur">
                  <p className="font-display text-lg text-navy-900">Beverly Hills Flagship</p>
                  <p className="text-sm text-ink-muted">1 Rodeo Drive, CA</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function InfoCard({ icon, title, lines }: { icon: React.ReactNode; title: string; lines: string[] }) {
  return (
    <div className="rounded-2xl border border-navy-100 bg-cream-50 p-5">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-navy-800 text-gold-400">{icon}</span>
      <h3 className="mt-3 font-display text-lg text-navy-900">{title}</h3>
      {lines.map((l, i) => <p key={i} className="text-sm text-ink-soft">{l}</p>)}
    </div>
  );
}
