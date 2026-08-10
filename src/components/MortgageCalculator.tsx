import { useState, useMemo } from 'react';
import { Calculator, DollarSign, Percent, CalendarDays, Wallet } from 'lucide-react';
import { Reveal, Input } from '@/components/ui';

function formatCurrency(n: number) {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
}

export function MortgageCalculator() {
  const [price, setPrice] = useState('1500000');
  const [down, setDown] = useState('300000');
  const [rate, setRate] = useState('5.5');
  const [years, setYears] = useState('30');

  const monthly = useMemo(() => {
    const p = Math.max(0, Number(price) - Number(down));
    const r = Number(rate) / 100 / 12;
    const n = Number(years) * 12;
    if (r === 0) return p / n;
    return (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  }, [price, down, rate, years]);

  const loanAmount = Math.max(0, Number(price) - Number(down));
  const downPct = Number(price) > 0 ? (Number(down) / Number(price)) * 100 : 0;

  return (
    <section className="relative py-24">
      <div className="container-lux">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <span className="eyebrow">Plan Your Investment</span>
            <h2 className="mt-4 font-display text-display-lg font-medium text-navy-900 text-balance">
              Mortgage calculator
            </h2>
            <p className="mt-4 text-ink-soft leading-relaxed">
              Estimate your monthly payment in seconds. Adjust the price, down payment,
              rate, and term to model different scenarios for your purchase.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-ink-soft">
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-gold-500" /> Transparent, no-obligation estimates</li>
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-gold-500" /> Connected to our preferred lending partners</li>
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-gold-500" /> Tailored to luxury and jumbo loan scenarios</li>
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-3xl border border-navy-100 bg-white p-7 shadow-lift sm:p-9">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-navy-800 text-gold-400">
                  <Calculator size={20} />
                </span>
                <h3 className="font-display text-xl text-navy-900">Payment Estimator</h3>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field icon={<DollarSign size={14} />}>
                  <Input label="Property Price" type="number" value={price} onChange={setPrice} />
                </Field>
                <Field icon={<Wallet size={14} />}>
                  <Input label="Down Payment" type="number" value={down} onChange={setDown} />
                </Field>
                <Field icon={<Percent size={14} />}>
                  <Input label="Interest Rate (%)" type="number" value={rate} onChange={setRate} />
                </Field>
                <Field icon={<CalendarDays size={14} />}>
                  <Input label="Loan Duration (yrs)" type="number" value={years} onChange={setYears} />
                </Field>
              </div>

              {/* Result */}
              <div className="mt-7 rounded-2xl bg-navy-900 p-6 text-white">
                <p className="text-xs uppercase tracking-wider text-cream-100/70">Estimated Monthly Payment</p>
                <p className="mt-1 font-display text-4xl font-semibold text-gold-300">{formatCurrency(monthly)}</p>
                <div className="mt-5 grid grid-cols-2 gap-4 border-t border-white/10 pt-5 text-sm">
                  <div>
                    <p className="text-cream-100/60">Loan Amount</p>
                    <p className="font-semibold text-white">{formatCurrency(loanAmount)}</p>
                  </div>
                  <div>
                    <p className="text-cream-100/60">Down Payment</p>
                    <p className="font-semibold text-white">{formatCurrency(Number(down))} · {downPct.toFixed(0)}%</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return <div className="relative">{children}</div>;
}
