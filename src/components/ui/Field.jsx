const BASE =
  'w-full rounded-lg border-slate-300 bg-white text-sm text-slate-900 shadow-sm placeholder:text-slate-400 transition-colors focus:border-primary focus:ring-2 focus:ring-primary/25 hover:border-slate-400 disabled:bg-slate-50 disabled:text-slate-400 disabled:hover:border-slate-300';

// Labeled input/textarea/select with optional helper text — replaces
// repeated <label>+<input> blocks. `as="textarea"` renders a <textarea>,
// `as="select"` renders a <select> (pass <option> elements as children);
// everything else (value, onChange, placeholder, rows, required, disabled,
// ...) passes straight through to the underlying control.
export default function Field({ label, helperText, as = 'input', className = '', ...props }) {
  const Control = as === 'textarea' ? 'textarea' : as === 'select' ? 'select' : 'input';
  const sizing = as === 'textarea' ? 'py-2.5 leading-relaxed' : 'h-10 py-0';
  return (
    <label className="block">
      {label && <span className="block text-[13px] font-medium text-slate-700 mb-1.5">{label}</span>}
      <Control className={`${BASE} ${sizing} ${className}`} {...props} />
      {helperText && <span className="block text-xs text-slate-500 mt-1.5 leading-relaxed">{helperText}</span>}
    </label>
  );
}
