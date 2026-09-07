import Card from './Card.jsx';
import Skeleton from './Skeleton.jsx';

// A single dashboard overview tile — icon, big number, label. Every value
// this renders must come from real, already-fetched data (Dashboard.jsx's
// own comment explains exactly which); `value={null}` renders a loading
// skeleton instead of a placeholder number, so a still-loading stat is
// never mistaken for a real zero.
export default function StatCard({ icon: Icon, label, value, tone = 'primary' }) {
  const toneClass = {
    primary: 'bg-primary-soft text-primary ring-indigo-600/10',
    success: 'bg-success-soft text-success ring-emerald-600/10',
    warning: 'bg-warning-soft text-warning ring-amber-600/10',
  }[tone];

  return (
    <Card padding="sm" className="flex items-center gap-4 sm:p-5">
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ring-1 ring-inset ${toneClass}`}>
        <Icon className="w-5 h-5" />
      </div>
      <div className="min-w-0">
        {value === null ? (
          <Skeleton className="h-7 w-12 mb-1" />
        ) : (
          <p className="text-[26px] font-semibold tracking-tight text-slate-900 leading-none">{value}</p>
        )}
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500 mt-1.5">{label}</p>
      </div>
    </Card>
  );
}
