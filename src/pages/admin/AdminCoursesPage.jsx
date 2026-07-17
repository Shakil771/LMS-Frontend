import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { courseApi } from '../../api/courseApi';
import Badge from '../../components/ui/Badge';
import Pagination from '../../components/ui/Pagination';
import Spinner from '../../components/ui/Spinner';
import { usePagination } from '../../hooks/usePagination';
import { formatCurrency } from '../../utils/formatters';

const STATUS_VARIANT = { published: 'success', draft: 'default', archived: 'warning' };

const AdminCoursesPage = () => {
  const { page, setPage } = usePagination(15);
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['admin-courses', page],
    queryFn: () => courseApi.getAllAdmin({ page, limit: 15 }),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => courseApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-courses'] });
      toast.success('Course deleted');
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed to delete course'),
  });

  const courses = data?.data?.courses || [];
  const meta = data?.meta || { totalPages: 1 };

  if (isLoading) return <Spinner fullPage />;

  return (
    <div>
      <h1 className="text-2xl font-black mb-6">Manage Courses</h1>

      <div className="card-surface overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 dark:bg-surface-dark text-left">
            <tr>
              <th className="px-4 py-3 font-bold">Course</th>
              <th className="px-4 py-3 font-bold">Instructor</th>
              <th className="px-4 py-3 font-bold">Price</th>
              <th className="px-4 py-3 font-bold">Status</th>
              <th className="px-4 py-3 font-bold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {courses.map((c) => (
              <tr key={c._id}>
                <td className="px-4 py-3 max-w-xs truncate font-semibold">{c.title}</td>
                <td className="px-4 py-3">{c.instructor?.name}</td>
                <td className="px-4 py-3">{formatCurrency(c.discountPrice || c.price)}</td>
                <td className="px-4 py-3">
                  <Badge variant={STATUS_VARIANT[c.status]}>{c.status}</Badge>
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => {
                      if (window.confirm(`Delete "${c.title}"? This cannot be undone.`)) deleteMutation.mutate(c._id);
                    }}
                    className="text-xs font-semibold text-danger hover:underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pagination currentPage={page} totalPages={meta.totalPages} onPageChange={setPage} />
    </div>
  );
};

export default AdminCoursesPage;
