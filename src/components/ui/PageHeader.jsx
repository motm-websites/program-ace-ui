import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Skeleton from './Skeleton.jsx';

// The "back link + icon + title + subtitle" header repeated identically
// across the per-project sub-pages (PseoAgentConnections.jsx,
// PseoAgentPublishedPages.jsx). `subtitleLoading` renders the same
// Skeleton placeholder both call sites already used while the project
// name is still being fetched.
export default function PageHeader({ backTo, backLabel = 'Back to workflow', icon: Icon, title, subtitle, subtitleLoading, actions }) {
  return (
    <div className="space-y-3">
      {backTo && (
        <Link
          to={backTo}
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-slate-500 transition-colors hover:text-slate-900"
        >
          <ArrowLeft className="w-4 h-4" /> {backLabel}
        </Link>
      )}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          {Icon && (
            <span className="hidden sm:flex w-10 h-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary ring-1 ring-inset ring-indigo-600/10">
              <Icon className="w-5 h-5" />
            </span>
          )}
          <div className="min-w-0">
            <h1 className="text-[22px] font-semibold tracking-tight text-slate-900 truncate">{title}</h1>
            {subtitleLoading ? (
              <Skeleton className="h-4 w-32 mt-1.5" />
            ) : (
              subtitle && <p className="text-sm text-slate-500 mt-0.5 truncate">{subtitle}</p>
            )}
          </div>
        </div>
        {actions && <div className="flex items-center gap-2 shrink-0">{actions}</div>}
      </div>
    </div>
  );
}
