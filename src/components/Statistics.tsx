import { stats } from '@/data';
import { useCountUp } from '@/components/ui';
import { useInView } from '@/hooks';
import { Reveal } from '@/components/ui';

export function Statistics() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section className="relative py-20">
      <div className="container-lux">
        <div
          ref={ref}
          className="grid grid-cols-2 gap-8 rounded-3xl border border-navy-100 bg-white p-10 shadow-soft lg:grid-cols-4 lg:p-14"
        >
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 100} className="text-center">
              <Counter value={s.value} suffix={s.suffix} active={inView} />
              <p className="mt-2 text-sm font-medium uppercase tracking-wider text-ink-muted">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Counter({ value, suffix, active }: { value: number; suffix: string; active: boolean }) {
  const n = useCountUp(value, active);
  return (
    <p className="font-display text-5xl font-semibold text-navy-900">
      {n.toLocaleString('en-US')}{suffix}
    </p>
  );
}
