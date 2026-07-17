import { useQuery } from '@tanstack/react-query';
import { categoryApi } from '../../api/categoryApi';

const LEVELS = [
  { value: '', label: 'All Levels' },
  { value: 'beginner', label: 'Beginner' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'advanced', label: 'Advanced' },
  { value: 'all-levels', label: 'All Levels (course-defined)' },
];

const PRICE_RANGES = [
  { value: '', label: 'All Prices' },
  { value: '0-0', label: 'Free' },
  { value: '0-50', label: 'Under $50' },
  { value: '50-100', label: '$50 - $100' },
  { value: '100-99999', label: '$100+' },
];

const RATINGS = [
  { value: '', label: 'All Ratings' },
  { value: '4.5', label: '4.5 & up' },
  { value: '4', label: '4.0 & up' },
  { value: '3.5', label: '3.5 & up' },
];

/**
 * Sidebar with category, level, price, and rating filters for the course browse page.
 * @param {object} filters - current filter values
 * @param {(newFilters: object) => void} onChange
 */
const CourseFilters = ({ filters, onChange }) => {
  const { data } = useQuery({ queryKey: ['categories'], queryFn: () => categoryApi.getAll() });
  const categories = data?.data?.categories || [];

  return (
    <aside className="w-full lg:w-64 flex-shrink-0 space-y-6">
      <div>
        <h4 className="font-bold text-sm mb-3">Category</h4>
        <div className="space-y-2 max-h-56 overflow-y-auto scrollbar-thin pr-2">
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <input
              type="radio"
              name="category"
              checked={!filters.category}
              onChange={() => onChange({ ...filters, category: '' })}
            />
            All Categories
          </label>
          {categories.map((cat) => (
            <label key={cat._id} className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="radio"
                name="category"
                checked={filters.category === cat._id}
                onChange={() => onChange({ ...filters, category: cat._id })}
              />
              {cat.name}
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="font-bold text-sm mb-3">Level</h4>
        <div className="space-y-2">
          {LEVELS.map((lvl) => (
            <label key={lvl.value} className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="radio"
                name="level"
                checked={filters.level === lvl.value}
                onChange={() => onChange({ ...filters, level: lvl.value })}
              />
              {lvl.label}
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="font-bold text-sm mb-3">Price</h4>
        <div className="space-y-2">
          {PRICE_RANGES.map((range) => (
            <label key={range.value} className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="radio"
                name="price"
                checked={filters.priceRange === range.value}
                onChange={() => onChange({ ...filters, priceRange: range.value })}
              />
              {range.label}
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="font-bold text-sm mb-3">Rating</h4>
        <div className="space-y-2">
          {RATINGS.map((r) => (
            <label key={r.value} className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="radio"
                name="rating"
                checked={filters.rating === r.value}
                onChange={() => onChange({ ...filters, rating: r.value })}
              />
              {r.label}
            </label>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default CourseFilters;
