import { forwardRef } from 'react';
import { cn } from '../../utils/cn';

/**
 * Select dropdown. `options` is an array of { value, label }.
 */
const Select = forwardRef(({ label, error, options = [], className = '', id, placeholder, ...props }, ref) => {
  const selectId = id || props.name;

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={selectId} className="block text-sm font-semibold text-ink-light dark:text-ink-dark mb-1.5">
          {label}
        </label>
      )}
      <select
        id={selectId}
        ref={ref}
        className={cn('input-field cursor-pointer', error && 'border-danger focus:ring-danger', className)}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="mt-1.5 text-xs text-danger">{error}</p>}
    </div>
  );
});

Select.displayName = 'Select';

export default Select;
