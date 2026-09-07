// Generic icon + heading + description + optional CTA.
export default function EmptyState({ icon: Icon, title, description, action, accent = false, bordered = true, className = '' }) {
  return (
    <div
      className={`flex flex-col items-center justify-center text-center px-6 py-14 ${bordered ? 'rounded-2xl' : ''} ${
        accent
          ? 'bg-gradient-to-br from-indigo-50 via-white to-violet-50 border border-indigo-100'
          : bordered
            ? 'border border-dashed border-slate-300 bg-slate-50/60'
            : ''
      } ${className}`}
    >
      {Icon && (
        <div
          className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ring-1 ring-inset ${
            accent
              ? 'bg-gradient-to-br from-indigo-600 to-violet-600 ring-indigo-500/20'
              : 'bg-white ring-slate-200 shadow-sm'
          }`}
        >
          <Icon className={`w-6 h-6 ${accent ? 'text-white' : 'text-slate-400'}`} />
        </div>
      )}
      <h3 className="text-base font-semibold tracking-tight text-slate-900 mb-1.5">{title}</h3>
      {description && <p className="text-sm leading-relaxed text-slate-500 max-w-sm mb-6">{description}</p>}
      {action}
    </div>
  );
}
