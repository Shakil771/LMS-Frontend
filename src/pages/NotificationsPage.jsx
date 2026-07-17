import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { HiOutlineBell } from 'react-icons/hi';
import { notificationApi } from '../api/notificationApi';
import EmptyState from '../components/ui/EmptyState';
import Button from '../components/ui/Button';
import { cn } from '../utils/cn';
import { formatDate } from '../utils/formatters';

const NotificationsPage = () => {
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['notifications'],
    queryFn: () => notificationApi.getAll({ limit: 50 }),
  });

  const markReadMutation = useMutation({
    mutationFn: (id) => notificationApi.markAsRead(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['notifications'] }),
  });

  const markAllReadMutation = useMutation({
    mutationFn: () => notificationApi.markAllAsRead(),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['notifications'] }),
  });

  const notifications = data?.data?.notifications || [];

  if (isLoading) return null;

  return (
    <div className="max-w-2xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-black">Notifications</h1>
        {notifications.some((n) => !n.isRead) && (
          <Button variant="ghost" size="sm" onClick={() => markAllReadMutation.mutate()}>
            Mark all as read
          </Button>
        )}
      </div>

      {notifications.length === 0 ? (
        <EmptyState icon={HiOutlineBell} title="No notifications" description="You're all caught up!" />
      ) : (
        <div className="space-y-2">
          {notifications.map((n) => (
            <button
              key={n._id}
              onClick={() => !n.isRead && markReadMutation.mutate(n._id)}
              className={cn(
                'w-full text-left card-surface p-4 transition-colors',
                !n.isRead && 'border-l-4 border-l-primary bg-primary-50/50 dark:bg-primary-900/10'
              )}
            >
              <p className="font-semibold text-sm">{n.title}</p>
              <p className="mt-1 text-sm text-ink-muted">{n.message}</p>
              <p className="mt-2 text-xs text-gray-400">{formatDate(n.createdAt)}</p>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default NotificationsPage;
