import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { HiOutlineAcademicCap, HiOutlineUserGroup, HiOutlineBadgeCheck, HiOutlineClock } from 'react-icons/hi';
import { courseApi } from '../api/courseApi';
import { categoryApi } from '../api/categoryApi';
import CourseCard from '../components/course/CourseCard';
import { CourseCardSkeleton } from '../components/ui/Skeleton';
import { ROUTES } from '../constants/routes';

const STATS = [
  { icon: HiOutlineAcademicCap, label: 'Courses', value: '10,000+' },
  { icon: HiOutlineUserGroup, label: 'Students', value: '500,000+' },
  { icon: HiOutlineBadgeCheck, label: 'Instructors', value: '2,000+' },
  { icon: HiOutlineClock, label: 'Hours of Content', value: '50,000+' },
];

const HomePage = () => {
  const { data: coursesData, isLoading } = useQuery({
    queryKey: ['courses', 'featured'],
    queryFn: () => courseApi.getAll({ limit: 8, sort: '-totalEnrollments' }),
  });
  const { data: categoriesData } = useQuery({ queryKey: ['categories'], queryFn: () => categoryApi.getAll() });

  const courses = coursesData?.data?.courses || [];
  const categories = (categoriesData?.data?.categories || []).slice(0, 8);

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-900 via-primary-700 to-primary-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <h1 className="text-4xl md:text-5xl font-black leading-tight">
              Learn without limits, from anywhere in the world.
            </h1>
            <p className="mt-5 text-lg text-primary-100">
              Master new skills with expert-led courses in development, design, business, and more.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to={ROUTES.COURSES} className="btn bg-white text-primary-700 hover:bg-gray-100 px-7 py-3.5">
                Explore Courses
              </Link>
              <Link to={ROUTES.REGISTER} className="btn border-2 border-white text-white hover:bg-white/10 px-7 py-3.5">
                Become an Instructor
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex flex-col items-center text-center">
              <Icon className="h-8 w-8 text-primary mb-2" />
              <span className="text-2xl font-black">{value}</span>
              <span className="text-sm text-ink-muted">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl font-black mb-6">Top Categories</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat._id}
              to={`${ROUTES.COURSES}?category=${cat._id}`}
              className="card-surface p-5 text-center hover:shadow-card-hover transition-shadow"
            >
              <span className="font-bold text-sm">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Courses */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-black">Popular Courses</h2>
          <Link to={ROUTES.COURSES} className="text-primary font-semibold text-sm hover:underline">
            View all
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {isLoading
            ? Array.from({ length: 8 }).map((_, i) => <CourseCardSkeleton key={i} />)
            : courses.map((course) => <CourseCard key={course._id} course={course} />)}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
