import { Loader2 } from 'lucide-react';

const VARIANTS = {
  primary:
    'bg-primary text-white shadow-sm shadow-indigo-600/20 hover:bg-primary-hover active:bg-primary-hover focus-visible:ring-primary',
  secondary:
    'bg-white text-slate-700 border border-slate-300 shadow-sm hover:bg-slate-50 hover:border-slate-400 focus-visible:ring-slate-400',
  ghost: 'text-slate-500 hover:text-slate-900 hover:bg-slate-100 focus-visible:ring-slate-300',
  danger:
    'bg-white text-danger border border-red-200 shadow-sm hover:bg-danger-soft hover:border-red-300 focus-visible:ring-danger',
};

const SIZES = {
  sm: 'h-8 px-3 text-[13px] rounded-lg',
  md: 'h-10 px-4 text-sm rounded-lg',
  lg: 'h-11 px-5 text-sm rounded-xl',
};

// Shared primary/secondary/ghost/danger button — collapses the
// loading-spinner + disabled boilerplate that would otherwise be
// hand-repeated in every form. Same props as before; only the visual
// treatment (flat solid primary, fixed control heights, focus ring)
// changed for the SaaS visual pass.
export default function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  fullWidth = false,
  className = '',
  children,
  ...props
}) {
  return (
    <button
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 font-medium whitespace-nowrap transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none ${VARIANTS[variant]} ${SIZES[size] || SIZES.md} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {loading && <Loader2 className="w-4 h-4 animate-spin" />}
      {children}
    </button>
  );
}
