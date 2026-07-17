import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { HiOutlinePlusCircle, HiOutlinePencil, HiOutlineUsers, HiOutlineTrash, HiOutlineCollection } from 'react-icons/hi';
import { courseApi } from '../../api/courseApi';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import { formatCurrency } from '../../utils/formatters';
import { ROUTES } from '../../constants/routes';

const STATUS_VARIANT = { published: 'success', draft: 'default', archived: 'warning' };

const InstructorCoursesPage = () => {
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ['instructor-courses'],
    queryFn: () => courseApi.getInstructorCourses({ limit: 50 }),
  });

  const publishMutation = useMutation({
    mutationFn: (id) => courseApi.togglePublish(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['instructor-courses'] });
      toast.success('Course status updated');
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed to update course'),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => courseApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['instructor-courses'] });
      toast.success('Course deleted');
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed to delete course'),
  });

  const courses = data?.data?.courses || [];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-black">My Courses</h1>
        <Link to={ROUTES.INSTRUCTOR_COURSE_NEW} className="btn-primary">
          <HiOutlinePlusCircle className="h-4 w-4" /> New Course
        </Link>
      </div>

      {!isLoading && courses.length === 0 ? (
        <EmptyState
          icon={HiOutlineCollection}
          title="No courses yet"
          description="Create your first course to start teaching."
          action={
            <Link to={ROUTES.INSTRUCTOR_COURSE_NEW}>
              <Button>Create Course</Button>
            </Link>
          }
        />
      ) : (
        <div className="card-surface overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-surface-dark text-left">
              <tr>
                <th className="px-4 py-3 font-bold">Course</th>
                <th className="px-4 py-3 font-bold">Price</th>
                <th className="px-4 py-3 font-bold">Students</th>
                <th className="px-4 py-3 font-bold">Status</th>
                <th className="px-4 py-3 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {courses.map((course) => (
                <tr key={course._id}>
                  <td className="px-4 py-3 font-semibold max-w-xs truncate">{course.title}</td>
                  <td className="px-4 py-3">{formatCurrency(course.discountPrice || course.price)}</td>
                  <td className="px-4 py-3">{course.totalEnrollments}</td>
                  <td className="px-4 py-3">
                    <Badge variant={STATUS_VARIANT[course.status]}>{course.status}</Badge>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1.5">
                      <Link
                        to={ROUTES.INSTRUCTOR_COURSE_CURRICULUM(course._id)}
                        className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800"
                        title="Curriculum"
                      >
                        <HiOutlineCollection className="h-4 w-4" />
                      </Link>
                      <Link
                        to={ROUTES.INSTRUCTOR_COURSE_EDIT(course._id)}
                        className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800"
                        title="Edit"
                      >
                        <HiOutlinePencil className="h-4 w-4" />
                      </Link>
                      <Link
                        to={ROUTES.INSTRUCTOR_COURSE_STUDENTS(course._id)}
                        className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800"
                        title="Students"
                      >
                        <HiOutlineUsers className="h-4 w-4" />
                      </Link>
                      <button
                        onClick={() => publishMutation.mutate(course._id)}
                        className="text-xs font-semibold text-primary hover:underline px-2"
                      >
                        {course.status === 'published' ? 'Unpublish' : 'Publish'}
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm('Delete this course? This cannot be undone.')) {
                            deleteMutation.mutate(course._id);
                          }
                        }}
                        className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800 text-danger"
                        title="Delete"
                      >
                        <HiOutlineTrash className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default InstructorCoursesPage;
