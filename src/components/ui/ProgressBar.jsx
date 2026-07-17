import { cn } from '../../utils/cn';

/**
 * Horizontal progress bar, used for course completion percentage.
 * @param {number} value - 0-100
 */
const ProgressBar = ({ value = 0, showLabel = false, className = '', barClassName = '' }) => {
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div className={cn('w-full', className)}>
      <div className="w-full h-2 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
        <div
          className={cn('h-full rounded-full bg-primary transition-all duration-500', barClassName)}
          style={{ width: `${clamped}%` }}
        />
      </div>
      {showLabel && <p className="mt-1 text-xs text-ink-muted">{clamped}% complete</p>}
    </div>
  );
};

export default ProgressBar;
