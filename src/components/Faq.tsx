import { faqs } from '@/data';
import { Reveal, Accordion } from '@/components/ui';

export function Faq() {
  return (
    <section className="relative py-24">
      <div className="container-lux">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <span className="eyebrow">Questions & Answers</span>
            <h2 className="mt-4 font-display text-display-lg font-medium text-navy-900 text-balance">
              Everything you need to know
            </h2>
            <p className="mt-4 text-ink-soft leading-relaxed">
              Can't find what you're looking for? Our advisory team is available around the
              clock to answer any question, however specific.
            </p>
            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy-800 link-underline"
            >
              Speak with an advisor →
            </a>
          </Reveal>

          <Reveal delay={120}>
            <Accordion items={faqs} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
