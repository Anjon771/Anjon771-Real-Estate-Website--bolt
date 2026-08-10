import { useState, useCallback } from 'react';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { testimonials } from '@/data';
import { Reveal } from '@/components/ui';

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const count = testimonials.length;

  const go = useCallback((dir: number) => {
    setIndex((i) => (i + dir + count) % count);
  }, [count]);

  const active = testimonials[index];

  return (
    <section className="relative overflow-hidden bg-navy-900 py-24 text-white">
      {/* Decorative glow */}
      <div className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-gold-500/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -left-24 h-72 w-72 rounded-full bg-navy-500/20 blur-3xl" />

      <div className="container-lux relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow justify-center text-gold-300"><span className="text-gold-300">Client Voices</span></span>
          <h2 className="mt-4 font-display text-display-lg font-medium text-balance">
            Trusted by those who expect more
          </h2>
        </Reveal>

        <div className="relative mx-auto mt-14 max-w-3xl">
          <Quote className="mx-auto text-gold-400/40" size={56} />

          <div key={active.id} className="mt-6 text-center" style={{ animation: 'fade-up 0.5s ease both' }}>
            <div className="mb-5 flex items-center justify-center gap-1">
              {Array.from({ length: active.rating }).map((_, i) => (
                <Star key={i} size={18} className="fill-gold-400 text-gold-400" />
              ))}
            </div>
            <p className="font-display text-2xl leading-relaxed text-cream-100/95 sm:text-[1.7rem]">
              "{active.quote}"
            </p>
            <div className="mt-8">
              <p className="font-semibold text-white">{active.name}</p>
              <p className="text-sm text-cream-100/70">{active.role}</p>
            </div>
          </div>

          {/* Controls */}
          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white transition-all hover:bg-white hover:text-navy-900"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${i === index ? 'w-8 bg-gold-400' : 'w-2 bg-white/30 hover:bg-white/60'}`}
                />
              ))}
            </div>
            <button
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white transition-all hover:bg-white hover:text-navy-900"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
