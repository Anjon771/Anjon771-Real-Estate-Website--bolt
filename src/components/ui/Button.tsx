import { type ReactNode } from 'react';

type Variant = 'primary' | 'gold' | 'outline' | 'ghost' | 'dark';
type Size = 'sm' | 'md' | 'lg';

const base =
  'ripple inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-300 ease-premium select-none disabled:opacity-50 disabled:pointer-events-none';

const variants: Record<Variant, string> = {
  primary: 'bg-navy-800 text-white hover:bg-navy-900 shadow-soft hover:shadow-lift hover:-translate-y-0.5',
  gold: 'bg-gold-500 text-navy-900 hover:bg-gold-400 shadow-soft hover:shadow-glow hover:-translate-y-0.5',
  outline: 'border border-navy-200 text-navy-800 bg-white/60 hover:bg-navy-800 hover:text-white hover:border-navy-800',
  ghost: 'text-navy-700 hover:bg-navy-50',
  dark: 'bg-navy-950 text-cream-100 hover:bg-navy-900 shadow-soft hover:shadow-lift',
};

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-xs tracking-wide',
  md: 'h-12 px-6 text-sm tracking-wide',
  lg: 'h-14 px-8 text-sm tracking-[0.1em] uppercase',
};

type ButtonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  ariaLabel?: string;
};

export function Button({ children, variant = 'primary', size = 'md', className = '', onClick, type = 'button', ariaLabel }: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </button>
  );
}
