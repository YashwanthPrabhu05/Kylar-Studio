import { cn } from '@/lib/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-1.5 whitespace-nowrap border font-medium transition-[background-color,transform] duration-(--duration-fast) ease-out active:scale-[0.98] aria-disabled:opacity-55 disabled:opacity-55';

const buttonVariants: Record<ButtonVariant, string> = {
  primary: 'border-ink bg-ink text-ink-fg hover:bg-ink-hover',
  secondary: 'border-line bg-surface text-fg hover:bg-hover active:bg-pressed',
  ghost: 'border-transparent bg-transparent text-accent hover:bg-hover',
  danger: 'border-danger-solid bg-danger-solid text-on-solid hover:bg-danger-solid-hover',
};

const buttonSizes: Record<ButtonSize, string> = {
  sm: 'h-8 rounded-control px-3 text-xs',
  md: 'h-9 rounded-control px-3.5 text-sm',
  lg: 'h-10 rounded-control px-4 text-sm',
};

interface ButtonStyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

/** Class string for anything that should look like a button (e.g. a router Link). */
export function buttonStyles({ variant = 'secondary', size = 'md', className }: ButtonStyleOptions = {}): string {
  return cn(base, buttonVariants[variant], buttonSizes[size], className);
}
