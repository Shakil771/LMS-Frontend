import { cn } from '../../utils/cn';

const VARIANT_CLASSES = {
  default: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
  primary: 'bg-primary-50 text-primary-700 dark:bg-primary-900/40 dark:text-primary-200',
  success: 'bg-green-50 text-success dark:bg-green-900/30',
  warning: 'bg-amber-50 text-warning dark:bg-amber-900/30',
  danger: 'bg-red-50 text-danger dark:bg-red-900/30',
};

/**
 * Small pill-shaped status label, e.g. "Published", "Draft", "Suspended".
 */
const Badge = ({ children, variant = 'default', className = '' }) => (
  <span className={cn('inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold', VARIANT_CLASSES[variant], className)}>
    {children}
  </span>
);

export default Badge;
