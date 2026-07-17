import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { HiOutlineSearch } from 'react-icons/hi';
import { userApi } from '../../api/userApi';
import Avatar from '../../components/ui/Avatar';
import Badge from '../../components/ui/Badge';
import Select from '../../components/ui/Select';
import Pagination from '../../components/ui/Pagination';
import Spinner from '../../components/ui/Spinner';
import { usePagination } from '../../hooks/usePagination';
import { useDebounce } from '../../hooks/useDebounce';

const ROLE_OPTIONS = [
  { value: '', label: 'All Roles' },
  { value: 'student', label: 'Student' },
  { value: 'instructor', label: 'Instructor' },
  { value: 'admin', label: 'Admin' },
];

const STATUS_VARIANT = { active: 'success', suspended: 'danger', deleted: 'default' };

const AdminUsersPage = () => {
  const { page, setPage } = usePagination(15);
  const [search, setSearch] = useState('');
  const [role, setRole] = useState('');
  const debouncedSearch = useDebounce(search, 400);
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['admin-users', page, debouncedSearch, role],
    queryFn: () => userApi.getAllAdmin({ page, limit: 15, search: debouncedSearch, role: role || undefined }),
  });

  const suspendMutation = useMutation({
    mutationFn: ({ id, reason }) => userApi.toggleSuspend(id, reason),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-users'] });
      toast.success('User status updated');
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed to update user'),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => userApi.deleteAdmin(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-users'] });
      toast.success('User deleted');
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed to delete user'),
  });

  const users = data?.data?.users || [];
  const meta = data?.meta || { totalPages: 1 };

  return (
    <div>
      <h1 className="text-2xl font-black mb-6">Manage Users</h1>

      <div className="flex gap-3 mb-5">
        <div className="relative flex-1 max-w-sm">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or email..."
            className="input-field pl-9"
          />
          <HiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        </div>
        <Select options={ROLE_OPTIONS} value={role} onChange={(e) => setRole(e.target.value)} className="w-40" />
      </div>

      {isLoading ? (
        <Spinner fullPage />
      ) : (
        <div className="card-surface overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-surface-dark text-left">
              <tr>
                <th className="px-4 py-3 font-bold">User</th>
                <th className="px-4 py-3 font-bold">Role</th>
                <th className="px-4 py-3 font-bold">Status</th>
                <th className="px-4 py-3 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {users.map((u) => (
                <tr key={u._id}>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar src={u.avatar?.url} name={u.name} size="sm" />
                      <div>
                        <p className="font-semibold">{u.name}</p>
                        <p className="text-xs text-ink-muted">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 capitalize">{u.role}</td>
                  <td className="px-4 py-3">
                    <Badge variant={STATUS_VARIANT[u.status]}>{u.status}</Badge>
                  </td>
                  <td className="px-4 py-3 text-right space-x-3">
                    {u.role !== 'admin' && (
                      <>
                        <button
                          onClick={() => suspendMutation.mutate({ id: u._id })}
                          className="text-xs font-semibold text-primary hover:underline"
                        >
                          {u.status === 'suspended' ? 'Reactivate' : 'Suspend'}
                        </button>
                        <button
                          onClick={() => {
                            if (window.confirm(`Permanently delete ${u.name}?`)) deleteMutation.mutate(u._id);
                          }}
                          className="text-xs font-semibold text-danger hover:underline"
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Pagination currentPage={page} totalPages={meta.totalPages} onPageChange={setPage} />
    </div>
  );
};

export default AdminUsersPage;
