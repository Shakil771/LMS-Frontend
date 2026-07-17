import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { courseApi } from '../api/courseApi';
import CourseCard from '../components/course/CourseCard';
import CourseFilters from '../components/course/CourseFilters';
import { CourseCardSkeleton } from '../components/ui/Skeleton';
import Pagination from '../components/ui/Pagination';
import EmptyState from '../components/ui/EmptyState';
import Select from '../components/ui/Select';
import { usePagination } from '../hooks/usePagination';
import { useDebounce } from '../hooks/useDebounce';
import { HiOutlineSearch } from 'react-icons/hi';

const SORT_OPTIONS = [
  { value: '-totalEnrollments', label: 'Most Popular' },
  { value: '-createdAt', label: 'Newest' },
  { value: '-averageRating', label: 'Highest Rated' },
  { value: 'price', label: 'Price: Low to High' },
  { value: '-price', label: 'Price: High to Low' },
];

const CoursesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { page, setPage } = usePagination(12);
  const [searchInput, setSearchInput] = useState(searchParams.get('search') || '');
  const debouncedSearch = useDebounce(searchInput, 400);

  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    level: '',
    priceRange: '',
    rating: '',
  });
  const [sort, setSort] = useState('-totalEnrollments');

  const buildQueryParams = () => {
    const params = { page, limit: 12, sort };
    if (debouncedSearch) params.search = debouncedSearch;
    if (filters.category) params.category = filters.category;
    if (filters.level) params.level = filters.level;
    if (filters.rating) params['averageRating[gte]'] = filters.rating;
    if (filters.priceRange) {
      const [min, max] = filters.priceRange.split('-');
      params['price[gte]'] = min;
      params['price[lte]'] = max;
    }
    return params;
  };

  const { data, isLoading } = useQuery({
    queryKey: ['courses', 'browse', page, sort, debouncedSearch, filters],
    queryFn: () => courseApi.getAll(buildQueryParams()),
  });

  const courses = data?.data?.courses || [];
  const meta = data?.meta || { totalPages: 1, total: 0 };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-black">Browse Courses</h1>
        <div className="mt-4 relative max-w-xl">
          <input
            type="search"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search courses..."
            className="input-field pl-10"
          />
          <HiOutlineSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <CourseFilters filters={filters} onChange={setFilters} />

        <div className="flex-1">
          <div className="flex items-center justify-between mb-5">
            <p className="text-sm text-ink-muted">{meta.total} courses found</p>
            <Select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              options={SORT_OPTIONS}
              className="w-52"
            />
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {Array.from({ length: 9 }).map((_, i) => (
                <CourseCardSkeleton key={i} />
              ))}
            </div>
          ) : courses.length === 0 ? (
            <EmptyState
              icon={HiOutlineSearch}
              title="No courses found"
              description="Try adjusting your search or filters to find what you're looking for."
            />
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {courses.map((course) => (
                  <CourseCard key={course._id} course={course} />
                ))}
              </div>
              <Pagination currentPage={page} totalPages={meta.totalPages} onPageChange={setPage} />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CoursesPage;
