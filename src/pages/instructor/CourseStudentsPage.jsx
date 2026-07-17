import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { courseApi } from '../../api/courseApi';
import Avatar from '../../components/ui/Avatar';
import ProgressBar from '../../components/ui/ProgressBar';
import Spinner from '../../components/ui/Spinner';
import EmptyState from '../../components/ui/EmptyState';
import { HiOutlineUsers } from 'react-icons/hi';
import { formatDate } from '../../utils/formatters';

const CourseStudentsPage = () => {
  const { id } = useParams();

  const { data, isLoading } = useQuery({
    queryKey: ['course-students', id],
    queryFn: () => courseApi.getCourseStudents(id, { limit: 50 }),
  });

  const enrollments = data?.data?.enrollments || [];

  if (isLoading) return <Spinner fullPage />;

  return (
    <div>
      <h1 className="text-2xl font-black mb-6">Enrolled Students</h1>

      {enrollments.length === 0 ? (
        <EmptyState icon={HiOutlineUsers} title="No students yet" description="Once students enroll, they'll appear here." />
      ) : (
        <div className="card-surface divide-y divide-gray-100 dark:divide-gray-800">
          {enrollments.map((e) => (
            <div key={e._id} className="flex items-center gap-4 p-4">
              <Avatar src={e.student?.avatar?.url} name={e.student?.name} size="md" />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm truncate">{e.student?.name}</p>
                <p className="text-xs text-ink-muted truncate">{e.student?.email}</p>
              </div>
              <div className="w-40">
                <ProgressBar value={e.progressPercentage} showLabel />
              </div>
              <span className="text-xs text-gray-400 w-28 text-right">Enrolled {formatDate(e.enrolledAt)}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CourseStudentsPage;
