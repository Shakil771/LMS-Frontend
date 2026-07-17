import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { HiOutlineBookOpen, HiOutlineUsers, HiOutlineCurrencyDollar, HiOutlineStar } from 'react-icons/hi';
import { instructorApi } from '../../api/adminApi';
import Spinner from '../../components/ui/Spinner';
import Avatar from '../../components/ui/Avatar';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { ROUTES } from '../../constants/routes';

const StatCard = ({ icon: Icon, label, value }) => (
  <div className="card-surface p-5 flex items-center gap-4">
    <div className="h-12 w-12 rounded-full bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center">
      <Icon className="h-6 w-6 text-primary" />
    </div>
    <div>
      <p className="text-2xl font-black">{value}</p>
      <p className="text-xs text-ink-muted">{label}</p>
    </div>
  </div>
);

const InstructorDashboardPage = () => {
  const { data, isLoading } = useQuery({
    queryKey: ['instructor-dashboard'],
    queryFn: () => instructorApi.getDashboard(),
  });

  if (isLoading) return <Spinner fullPage />;

  const stats = data?.data;

  return (
    <div>
      <h1 className="text-2xl font-black mb-6">Instructor Dashboard</h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={HiOutlineBookOpen} label="Published Courses" value={stats.publishedCourses} />
        <StatCard icon={HiOutlineUsers} label="Total Students" value={stats.totalStudents} />
        <StatCard icon={HiOutlineCurrencyDollar} label="Total Earnings" value={formatCurrency(stats.totalEarnings)} />
        <StatCard icon={HiOutlineStar} label="Average Rating" value={stats.averageRating.toFixed(1)} />
      </div>

      <div className="card-surface p-6">
        <h2 className="font-bold mb-4">Recent Enrollments</h2>
        {stats.recentEnrollments.length === 0 ? (
          <p className="text-sm text-ink-muted">No enrollments yet.</p>
        ) : (
          <div className="space-y-3">
            {stats.recentEnrollments.map((e) => (
              <div key={e._id} className="flex items-center gap-3">
                <Avatar src={e.student?.avatar?.url} name={e.student?.name} size="sm" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">{e.student?.name}</p>
                  <p className="text-xs text-ink-muted truncate">enrolled in {e.course?.title}</p>
                </div>
                <span className="text-xs text-gray-400">{formatDate(e.enrolledAt)}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-6">
        <Link to={ROUTES.INSTRUCTOR_COURSE_NEW} className="btn-primary">
          Create New Course
        </Link>
      </div>
    </div>
  );
};

export default InstructorDashboardPage;
