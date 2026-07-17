import { useQuery } from '@tanstack/react-query';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { paymentApi } from '../../api/paymentApi';
import Spinner from '../../components/ui/Spinner';
import { formatCurrency } from '../../utils/formatters';

const InstructorEarningsPage = () => {
  const { data, isLoading } = useQuery({
    queryKey: ['instructor-earnings'],
    queryFn: () => paymentApi.getInstructorEarnings(),
  });

  if (isLoading) return <Spinner fullPage />;

  const { totalEarnings, totalSales, revenueByCourse } = data.data;

  const chartData = revenueByCourse.map((r) => ({
    name: r.course.title.length > 20 ? `${r.course.title.slice(0, 20)}...` : r.course.title,
    revenue: r.totalRevenue,
  }));

  return (
    <div>
      <h1 className="text-2xl font-black mb-6">Earnings Summary</h1>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="card-surface p-6">
          <p className="text-xs text-ink-muted">Total Earnings</p>
          <p className="text-3xl font-black mt-1">{formatCurrency(totalEarnings)}</p>
        </div>
        <div className="card-surface p-6">
          <p className="text-xs text-ink-muted">Total Sales</p>
          <p className="text-3xl font-black mt-1">{totalSales}</p>
        </div>
      </div>

      <div className="card-surface p-6">
        <h2 className="font-bold mb-4">Revenue by Course</h2>
        {chartData.length === 0 ? (
          <p className="text-sm text-ink-muted">No sales yet.</p>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip formatter={(value) => formatCurrency(value)} />
              <Bar dataKey="revenue" fill="#5624d0" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="card-surface p-6 mt-6">
        <h2 className="font-bold mb-4">Breakdown</h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b border-gray-100 dark:border-gray-800">
              <th className="pb-2 font-semibold">Course</th>
              <th className="pb-2 font-semibold">Sales</th>
              <th className="pb-2 font-semibold text-right">Revenue</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {revenueByCourse.map((r) => (
              <tr key={r.course._id}>
                <td className="py-2.5">{r.course.title}</td>
                <td className="py-2.5">{r.totalSales}</td>
                <td className="py-2.5 text-right font-semibold">{formatCurrency(r.totalRevenue)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InstructorEarningsPage;
