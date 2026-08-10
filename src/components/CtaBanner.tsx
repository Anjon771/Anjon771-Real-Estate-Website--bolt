import { ArrowRight, Phone } from 'lucide-react';
import { IMAGES } from '@/data';
import { Reveal, Button } from '@/components/ui';

export function CtaBanner() {
  return (
    <section className="relative py-12">
      <div className="container-lux">
        <Reveal>
          <div className="relative overflow-hidden rounded-4xl">
            <img
              src={IMAGES.cta}
              alt="Luxury estate with pool"
              className="h-[420px] w-full object-cover sm:h-[460px]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy-950/85 via-navy-950/55 to-navy-950/30" />
            <div className="absolute inset-0 flex flex-col justify-center p-8 sm:p-14 lg:p-20">
              <span className="eyebrow text-gold-300"><span className="text-gold-300">Begin Your Search</span></span>
              <h2 className="mt-4 max-w-xl font-display text-display-lg font-medium text-white text-balance">
                Find your dream home today
              </h2>
              <p className="mt-4 max-w-lg text-cream-100/85 leading-relaxed">
                Let our advisors curate a private selection of residences matched to your
                brief — and arrange viewings on your schedule.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button variant="gold" size="lg" onClick={() => (window.location.hash = '#contact')}>
                  Contact Agent <ArrowRight size={16} />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white/30 bg-white/10 text-white hover:bg-white hover:text-navy-900"
                  onClick={() => (window.location.hash = '#featured')}
                >
                  Browse Properties
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
