import { cn } from '../../utils/cn';

/**
 * Generic skeleton block. Compose these to build loading placeholders
 * that mirror the shape of the real content.
 */
export const Skeleton = ({ className = '' }) => <div className={cn('skeleton rounded', className)} />;

/**
 * Skeleton placeholder shaped like a CourseCard, for course grid loading states.
 */
export const CourseCardSkeleton = () => (
  <div className="card-surface overflow-hidden">
    <Skeleton className="w-full aspect-video" />
    <div className="p-4 space-y-2">
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-3 w-1/2" />
      <Skeleton className="h-3 w-1/3" />
      <Skeleton className="h-5 w-1/4 mt-2" />
    </div>
  </div>
);

/**
 * Skeleton placeholder for a table row (admin/instructor tables).
 */
export const TableRowSkeleton = ({ columns = 4 }) => (
  <tr>
    {Array.from({ length: columns }).map((_, i) => (
      <td key={i} className="px-4 py-3">
        <Skeleton className="h-4 w-full" />
      </td>
    ))}
  </tr>
);
