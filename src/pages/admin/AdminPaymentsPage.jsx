import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { paymentApi } from '../../api/paymentApi';
import Badge from '../../components/ui/Badge';
import Select from '../../components/ui/Select';
import Pagination from '../../components/ui/Pagination';
import Spinner from '../../components/ui/Spinner';
import { usePagination } from '../../hooks/usePagination';
import { formatCurrency, formatDate } from '../../utils/formatters';

const STATUS_OPTIONS = [
  { value: '', label: 'All Statuses' },
  { value: 'succeeded', label: 'Succeeded' },
  { value: 'pending', label: 'Pending' },
  { value: 'failed', label: 'Failed' },
  { value: 'refunded', label: 'Refunded' },
  { value: 'cancelled', label: 'Cancelled' },
];

const STATUS_VARIANT = { succeeded: 'success', pending: 'warning', failed: 'danger', refunded: 'default', cancelled: 'default' };

const AdminPaymentsPage = () => {
  const { page, setPage } = usePagination(15);
  const [status, setStatus] = useState('');

  const { data, isLoading } = useQuery({
    queryKey: ['admin-payments', page, status],
    queryFn: () => paymentApi.getAllAdmin({ page, limit: 15, status: status || undefined }),
  });

  const payments = data?.data?.payments || [];
  const meta = data?.meta || { totalPages: 1 };

  if (isLoading) return <Spinner fullPage />;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-black">Manage Payments</h1>
        <Select options={STATUS_OPTIONS} value={status} onChange={(e) => setStatus(e.target.value)} className="w-48" />
      </div>

      <div className="card-surface overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 dark:bg-surface-dark text-left">
            <tr>
              <th className="px-4 py-3 font-bold">Student</th>
              <th className="px-4 py-3 font-bold">Course</th>
              <th className="px-4 py-3 font-bold">Amount</th>
              <th className="px-4 py-3 font-bold">Status</th>
              <th className="px-4 py-3 font-bold">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {payments.map((p) => (
              <tr key={p._id}>
                <td className="px-4 py-3">{p.student?.name}</td>
                <td className="px-4 py-3 max-w-xs truncate">{p.course?.title}</td>
                <td className="px-4 py-3 font-semibold">{formatCurrency(p.amount)}</td>
                <td className="px-4 py-3">
                  <Badge variant={STATUS_VARIANT[p.status]}>{p.status}</Badge>
                </td>
                <td className="px-4 py-3 text-gray-400">{formatDate(p.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pagination currentPage={page} totalPages={meta.totalPages} onPageChange={setPage} />
    </div>
  );
};

export default AdminPaymentsPage;
