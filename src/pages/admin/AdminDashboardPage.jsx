import { useQuery } from '@tanstack/react-query';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { HiOutlineUsers, HiOutlineAcademicCap, HiOutlineBookOpen, HiOutlineCurrencyDollar } from 'react-icons/hi';
import { adminApi } from '../../api/adminApi';
import Spinner from '../../components/ui/Spinner';
import { formatCurrency, formatCompactNumber } from '../../utils/formatters';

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

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const AdminDashboardPage = () => {
  const { data: overviewData, isLoading: overviewLoading } = useQuery({
    queryKey: ['admin-overview'],
    queryFn: () => adminApi.getOverview(),
  });

  const { data: trendData } = useQuery({
    queryKey: ['admin-revenue-trend'],
    queryFn: () => adminApi.getRevenueTrend(),
  });

  const { data: topCoursesData } = useQuery({
    queryKey: ['admin-top-courses'],
    queryFn: () => adminApi.getTopCourses({ limit: 5 }),
  });

  if (overviewLoading) return <Spinner fullPage />;

  const stats = overviewData.data;
  const chartData = (trendData?.data?.trend || []).map((t) => ({
    name: `${MONTH_NAMES[t._id.month - 1]} ${t._id.year}`,
    revenue: t.revenue,
  }));
  const topCourses = topCoursesData?.data?.courses || [];

  return (
    <div>
      <h1 className="text-2xl font-black mb-6">Admin Dashboard</h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={HiOutlineUsers} label="Students" value={formatCompactNumber(stats.totalStudents)} />
        <StatCard icon={HiOutlineAcademicCap} label="Instructors" value={formatCompactNumber(stats.totalInstructors)} />
        <StatCard icon={HiOutlineBookOpen} label="Published Courses" value={stats.publishedCourses} />
        <StatCard icon={HiOutlineCurrencyDollar} label="Platform Revenue" value={formatCurrency(stats.platformRevenue)} />
      </div>

      <div className="card-surface p-6 mb-8">
        <h2 className="font-bold mb-4">Revenue Trend (12 months)</h2>
        {chartData.length === 0 ? (
          <p className="text-sm text-ink-muted">No revenue data yet.</p>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip formatter={(value) => formatCurrency(value)} />
              <Line type="monotone" dataKey="revenue" stroke="#5624d0" strokeWidth={2.5} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="card-surface p-6">
        <h2 className="font-bold mb-4">Top Performing Courses</h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b border-gray-100 dark:border-gray-800">
              <th className="pb-2 font-semibold">Course</th>
              <th className="pb-2 font-semibold">Instructor</th>
              <th className="pb-2 font-semibold">Students</th>
              <th className="pb-2 font-semibold text-right">Revenue</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {topCourses.map((c) => (
              <tr key={c._id}>
                <td className="py-2.5 max-w-xs truncate">{c.title}</td>
                <td className="py-2.5">{c.instructor?.name}</td>
                <td className="py-2.5">{c.totalEnrollments}</td>
                <td className="py-2.5 text-right font-semibold">{formatCurrency(c.totalRevenue)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
