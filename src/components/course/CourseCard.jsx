import { Link } from 'react-router-dom';
import { HiOutlineHeart, HiHeart } from 'react-icons/hi';
import { motion } from 'framer-motion';
import Rating from '../ui/Rating';
import { formatCurrency, formatCompactNumber } from '../../utils/formatters';
import { ROUTES } from '../../constants/routes';

/**
 * Course card shown in browse grids, search results, and dashboard listings.
 * @param {object} course
 * @param {boolean} [isWishlisted]
 * @param {(courseId: string) => void} [onToggleWishlist]
 */
const CourseCard = ({ course, isWishlisted = false, onToggleWishlist }) => {
  const effectivePrice = course.discountPrice > 0 ? course.discountPrice : course.price;
  const hasDiscount = course.discountPrice > 0 && course.discountPrice < course.price;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="card-surface overflow-hidden group flex flex-col h-full"
    >
      <Link to={ROUTES.COURSE_DETAILS(course.slug)} className="block relative aspect-video overflow-hidden bg-gray-100 dark:bg-gray-800">
        {course.thumbnail?.url ? (
          <img
            src={course.thumbnail.url}
            alt={course.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">No thumbnail</div>
        )}
        {onToggleWishlist && (
          <button
            onClick={(e) => {
              e.preventDefault();
              onToggleWishlist(course._id);
            }}
            className="absolute top-2.5 right-2.5 h-8 w-8 rounded-full bg-white/90 dark:bg-black/70 flex items-center justify-center shadow-sm"
            aria-label="Toggle wishlist"
          >
            {isWishlisted ? <HiHeart className="h-4 w-4 text-danger" /> : <HiOutlineHeart className="h-4 w-4" />}
          </button>
        )}
      </Link>

      <div className="p-4 flex flex-col flex-1">
        <Link to={ROUTES.COURSE_DETAILS(course.slug)}>
          <h3 className="font-bold text-ink-light dark:text-ink-dark line-clamp-2 hover:text-primary transition-colors">
            {course.title}
          </h3>
        </Link>
        <p className="mt-1 text-xs text-ink-muted line-clamp-1">{course.instructor?.name}</p>

        <div className="mt-2 flex items-center gap-1.5">
          <span className="text-amber-500 font-bold text-sm">{(course.averageRating || 0).toFixed(1)}</span>
          <Rating value={course.averageRating || 0} size="sm" />
          <span className="text-xs text-ink-muted">({formatCompactNumber(course.totalReviews || 0)})</span>
        </div>

        <div className="mt-auto pt-3 flex items-center gap-2">
          <span className="font-black text-ink-light dark:text-ink-dark">{formatCurrency(effectivePrice)}</span>
          {hasDiscount && <span className="text-xs text-ink-muted line-through">{formatCurrency(course.price)}</span>}
        </div>
      </div>
    </motion.div>
  );
};

export default CourseCard;
