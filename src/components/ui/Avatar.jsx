import { cn } from '../../utils/cn';

const SIZE_CLASSES = { sm: 'h-8 w-8 text-xs', md: 'h-10 w-10 text-sm', lg: 'h-16 w-16 text-lg', xl: 'h-24 w-24 text-2xl' };

/**
 * User avatar. Falls back to initials on a colored circle when no image URL is provided.
 */
const Avatar = ({ src, name = '', size = 'md', className = '' }) => {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={cn('rounded-full object-cover flex-shrink-0', SIZE_CLASSES[size], className)}
      />
    );
  }

  return (
    <div
      className={cn(
        'rounded-full bg-primary-500 text-white flex items-center justify-center font-bold flex-shrink-0',
        SIZE_CLASSES[size],
        className
      )}
    >
      {initials || '?'}
    </div>
  );
};

export default Avatar;
