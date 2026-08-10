import { type ReactNode } from 'react';

type BadgeProps = {
  children: ReactNode;
  tone?: 'navy' | 'gold' | 'green' | 'light';
  className?: string;
};

const tones = {
  navy: 'bg-navy-800 text-white',
  gold: 'bg-gold-500 text-navy-900',
  green: 'bg-emerald-100 text-emerald-700',
  light: 'bg-white/85 text-navy-800 backdrop-blur',
};

export function Badge({ children, tone = 'navy', className = '' }: BadgeProps) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] ${tones[tone]} ${className}`}>
      {children}
    </span>
  );
}
