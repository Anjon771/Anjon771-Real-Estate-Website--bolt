import { useState, type ReactNode } from 'react';

type Tab = { id: string; label: string };

type TabsProps = {
  tabs: Tab[];
  active: string;
  onChange: (id: string) => void;
  className?: string;
};

export function Tabs({ tabs, active, onChange, className = '' }: TabsProps) {
  return (
    <div className={`inline-flex flex-wrap items-center gap-1 rounded-full bg-navy-50 p-1 ${className}`}>
      {tabs.map((t) => {
        const isActive = t.id === active;
        return (
          <button
            key={t.id}
            onClick={() => onChange(t.id)}
            className={`relative rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
              isActive ? 'text-white' : 'text-navy-500 hover:text-navy-800'
            }`}
          >
            {isActive && (
              <span
                className="absolute inset-0 rounded-full bg-navy-800 shadow-soft"
                style={{ animation: 'fade-up 0.3s ease both' }}
              />
            )}
            <span className="relative z-10">{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export function useTabs<T extends string>(initial: T) {
  const [active, setActive] = useState<T>(initial);
  return { active, setActive };
}

type AccordionItem = { q: string; a: string };

export function Accordion({ items }: { items: AccordionItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-navy-100 rounded-2xl border border-navy-100 bg-white overflow-hidden">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-navy-50/60"
              aria-expanded={isOpen}
            >
              <span className="font-display text-lg text-navy-900">{item.q}</span>
              <span
                className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border border-navy-200 text-navy-700 transition-transform duration-300 ${
                  isOpen ? 'rotate-45 bg-navy-800 text-white border-navy-800' : ''
                }`}
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M7 1v12M1 7h12" />
                </svg>
              </span>
            </button>
            <div
              className="grid transition-all duration-300 ease-premium"
              style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
            >
              <div className="overflow-hidden">
                <p className="px-6 pb-6 text-ink-soft leading-relaxed">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

type SelectProps = {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  icon?: ReactNode;
};

export function Select({ label, value, onChange, options, icon }: SelectProps) {
  return (
    <label className="group flex flex-col gap-1.5">
      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-navy-400">{label}</span>
      <div className="relative flex items-center">
        {icon && <span className="absolute left-3 text-navy-400">{icon}</span>}
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full appearance-none rounded-xl border border-navy-100 bg-white py-3 pr-9 text-sm font-medium text-navy-800 transition-colors hover:border-navy-300 focus:border-navy-400 focus:outline-none ${icon ? 'pl-9' : 'pl-3'}`}
        >
          {options.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
        <svg className="pointer-events-none absolute right-3 text-navy-400" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M3 5l4 4 4-4" />
        </svg>
      </div>
    </label>
  );
}

type InputProps = {
  label: string;
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (v: string) => void;
  required?: boolean;
  textarea?: boolean;
};

export function Input({ label, type = 'text', placeholder, value, onChange, required, textarea }: InputProps) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-navy-400">{label}</span>
      {textarea ? (
        <textarea
          placeholder={placeholder}
          required={required}
          onChange={(e) => onChange?.(e.target.value)}
          rows={4}
          className="w-full resize-none rounded-xl border border-navy-100 bg-white px-4 py-3 text-sm text-navy-800 transition-colors hover:border-navy-300 focus:border-navy-400 focus:outline-none"
        />
      ) : (
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          required={required}
          onChange={(e) => onChange?.(e.target.value)}
          className="w-full rounded-xl border border-navy-100 bg-white px-4 py-3 text-sm text-navy-800 transition-colors hover:border-navy-300 focus:border-navy-400 focus:outline-none"
        />
      )}
    </label>
  );
}
