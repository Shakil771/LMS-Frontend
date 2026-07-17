import { HiStar, HiOutlineStar } from 'react-icons/hi';

/**
 * Displays a star rating (read-only) or an interactive rating input.
 * @param {number} value - current rating (0-5, can be fractional for display)
 * @param {(value: number) => void} [onChange] - if provided, renders as an interactive input
 * @param {'sm'|'md'|'lg'} [size]
 */
const Rating = ({ value = 0, onChange, size = 'md', showValue = false }) => {
  const sizeClasses = { sm: 'h-3.5 w-3.5', md: 'h-4 w-4', lg: 'h-5 w-5' };
  const isInteractive = typeof onChange === 'function';

  return (
    <div className="inline-flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= Math.round(value);
        const StarIcon = filled ? HiStar : HiOutlineStar;
        return (
          <button
            key={star}
            type="button"
            disabled={!isInteractive}
            onClick={() => isInteractive && onChange(star)}
            className={isInteractive ? 'cursor-pointer' : 'cursor-default'}
            aria-label={`${star} star${star > 1 ? 's' : ''}`}
          >
            <StarIcon className={`${sizeClasses[size]} text-amber-400`} />
          </button>
        );
      })}
      {showValue && <span className="ml-1 text-sm font-semibold text-ink-light dark:text-ink-dark">{value.toFixed(1)}</span>}
    </div>
  );
};

export default Rating;
