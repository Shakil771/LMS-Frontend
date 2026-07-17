import { forwardRef } from 'react';
import { cn } from '../../utils/cn';

const Textarea = forwardRef(({ label, error, className = '', id, rows = 4, ...props }, ref) => {
  const textareaId = id || props.name;

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={textareaId} className="block text-sm font-semibold text-ink-light dark:text-ink-dark mb-1.5">
          {label}
        </label>
      )}
      <textarea
        id={textareaId}
        ref={ref}
        rows={rows}
        className={cn('input-field resize-y', error && 'border-danger focus:ring-danger focus:border-danger', className)}
        {...props}
      />
      {error && <p className="mt-1.5 text-xs text-danger">{error}</p>}
    </div>
  );
});

Textarea.displayName = 'Textarea';

export default Textarea;
