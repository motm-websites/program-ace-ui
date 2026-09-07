const TONES = {
  live: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  failed: 'bg-red-50 text-red-700 ring-red-600/20',
  running: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  neutral: 'bg-slate-50 text-slate-600 ring-slate-500/20',
  approved: 'bg-indigo-50 text-indigo-700 ring-indigo-600/20',
};

// Generalized status pill — callers derive `tone` from whatever shape their
// own status data happens to be in.
export default function Badge({ tone = 'neutral', children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium leading-5 ring-1 ring-inset ${
        TONES[tone] || TONES.neutral
      } ${className}`}
    >
      {children}
    </span>
  );
}
