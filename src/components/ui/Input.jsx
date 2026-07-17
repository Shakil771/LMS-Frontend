import { forwardRef } from 'react';
import { cn } from '../../utils/cn';

/**
 * Text input with an optional label and validation error message.
 * Forwards refs so it integrates cleanly with react-hook-form's register().
 */
const Input = forwardRef(({ label, error, className = '', id, ...props }, ref) => {
  const inputId = id || props.name;

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="block text-sm font-semibold text-ink-light dark:text-ink-dark mb-1.5">
          {label}
        </label>
      )}
      <input
        id={inputId}
        ref={ref}
        className={cn('input-field', error && 'border-danger focus:ring-danger focus:border-danger', className)}
        {...props}
      />
      {error && <p className="mt-1.5 text-xs text-danger">{error}</p>}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
