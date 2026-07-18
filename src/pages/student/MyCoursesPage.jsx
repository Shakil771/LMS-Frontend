import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { HiOutlineBookOpen } from 'react-icons/hi';
import { enrollmentApi } from '../../api/enrollmentApi';
import ProgressBar from '../../components/ui/ProgressBar';
import { CourseCardSkeleton } from '../../components/ui/Skeleton';
import EmptyState from '../../components/ui/EmptyState';
import Button from '../../components/ui/Button';
import { formatDuration } from '../../utils/formatters';
import { ROUTES } from '../../constants/routes';

const TABS = [
  { value: '', label: 'All Courses' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
];

const MyCoursesPage = () => {
  const [statusFilter, setStatusFilter] = useState('');

  const { data, isLoading } = useQuery({
    queryKey: ['my-enrollments', statusFilter],
    queryFn: () => enrollmentApi.getMyCourses({ status: statusFilter, limit: 24 }),
  });

  const enrollments = data?.data?.enrollments || [];

  return (
    <div>
      <h1 className="text-2xl font-black mb-6">My Courses</h1>

      <div className="flex gap-2 mb-6 border-b border-gray-200 dark:border-gray-800">
        {TABS.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setStatusFilter(tab.value)}
            className={`px-4 py-2.5 text-sm font-semibold border-b-2 transition-colors ${
              statusFilter === tab.value
                ? 'border-primary text-primary'
                : 'border-transparent text-ink-muted hover:text-ink-light dark:hover:text-ink-dark'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <CourseCardSkeleton key={i} />
          ))}
        </div>
      ) : enrollments.length === 0 ? (
        <EmptyState
          icon={HiOutlineBookOpen}
          title="No courses yet"
          description="Once you enroll in a course, it will show up here."
          action={
            <Link to={ROUTES.COURSES}>
              <Button>Browse Courses</Button>
            </Link>
          }
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {enrollments.map((enrollment) => (
            <Link
              key={enrollment._id}
              to={ROUTES.COURSE_LEARN(enrollment.course?.slug)}
              className="card-surface overflow-hidden group"
            >
              <div className="aspect-video bg-gray-100 dark:bg-gray-800 overflow-hidden">
                {enrollment.course?.thumbnail?.url && (
                  <img
                    src={enrollment.course.thumbnail.url}
                    alt={enrollment.course.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                )}
              </div>
              <div className="p-4">
                <h3 className="font-bold text-sm line-clamp-2">{enrollment.course?.title}</h3>
                <p className="mt-1 text-xs text-ink-muted">{enrollment.course?.instructor?.name}</p>
                <div className="mt-3">
                  <ProgressBar value={enrollment.progressPercentage} showLabel />
                </div>
                {enrollment.isCompleted && (
                  <Link
                    to={ROUTES.CERTIFICATE(enrollment.course?._id)}
                    onClick={(e) => e.stopPropagation()}
                    className="mt-3 inline-block text-xs font-semibold text-primary hover:underline"
                  >
                    View Certificate
                  </Link>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyCoursesPage;
