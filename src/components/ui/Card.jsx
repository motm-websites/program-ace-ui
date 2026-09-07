const PADDING = {
  none: '',
  sm: 'p-4',
  md: 'p-5 sm:p-6',
  lg: 'p-6 sm:p-8',
};

// The bg-white/rounded-2xl/shadow/border wrapper used by every card in the
// app — one place to adjust card depth/radius everywhere at once.
// `interactive` adds the hover lift used by clickable project cards.
export default function Card({ padding = 'md', interactive = false, className = '', children, ...props }) {
  return (
    <div
      className={`bg-white rounded-2xl border border-slate-200/80 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-16px_rgba(15,23,42,0.18)] ${
        interactive
          ? 'transition-all duration-150 hover:border-slate-300 hover:shadow-[0_1px_2px_rgba(15,23,42,0.04),0_16px_32px_-20px_rgba(15,23,42,0.28)]'
          : ''
      } ${PADDING[padding] ?? PADDING.md} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
