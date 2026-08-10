import { ArrowUpRight, Clock } from 'lucide-react';
import { blogPosts } from '@/data';
import { Reveal, Button } from '@/components/ui';

export function Blog() {
  return (
    <section id="blog" className="relative scroll-mt-24 py-24">
      <div className="container-lux">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <Reveal className="max-w-xl">
            <span className="eyebrow">The Maison Noir Journal</span>
            <h2 className="mt-4 font-display text-display-lg font-medium text-navy-900 text-balance">
              Insights from the luxury market
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <Button variant="outline" size="md">View All Articles <ArrowUpRight size={16} /></Button>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-3">
          {blogPosts.map((post, i) => (
            <Reveal key={post.id} delay={i * 100}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-navy-100 bg-white shadow-soft transition-all duration-500 ease-premium hover:-translate-y-1.5 hover:shadow-lift">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[900ms] ease-premium group-hover:scale-110"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-navy-800 backdrop-blur">
                    {post.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-3 text-xs text-ink-muted">
                    <span>{post.date}</span>
                    <span className="flex items-center gap-1"><Clock size={12} /> {post.readTime} read</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl leading-snug text-navy-900 group-hover:text-navy-700">
                    {post.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm text-ink-soft leading-relaxed">{post.excerpt}</p>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-navy-800 transition-colors group-hover:text-gold-600">
                    Read article <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
