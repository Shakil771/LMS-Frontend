/**
 * Joins class name strings/conditionals together, filtering out falsy values.
 * Usage: cn('btn', isActive && 'btn-active', isDisabled ? 'opacity-50' : null)
 */
export const cn = (...classes) => classes.filter(Boolean).join(' ');
