import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { HiOutlineHeart } from 'react-icons/hi';
// import { wishlistApi } from '../api/wishlistApi';
// import CourseCard from '../components/course/CourseCard';
// import EmptyState from '../components/ui/EmptyState';
// import { CourseCardSkeleton } from '../components/ui/Skeleton';
// import { Link } from 'react-router-dom';
// import Button from '../components/ui/Button';
// import { ROUTES } from '../constants/routes';

const WishlistPage = () => {
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['wishlist'],
    queryFn: () => wishlistApi.getMyWishlist(),
  });

  const removeMutation = useMutation({
    mutationFn: (courseId) => wishlistApi.remove(courseId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['wishlist'] });
      toast.success('Removed from wishlist');
    },
  });

  const wishlistItems = (data?.data?.wishlist || []).filter((item) => item.course);

  return (
    <div>
      <h1 className="text-2xl font-black mb-6">My Wishlist</h1>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <CourseCardSkeleton key={i} />
          ))}
        </div>
      ) : wishlistItems.length === 0 ? (
        <EmptyState
          icon={HiOutlineHeart}
          title="Your wishlist is empty"
          description="Save courses you're interested in to revisit them later."
          action={
            <Link to={ROUTES.COURSES}>
              <Button>Browse Courses</Button>
            </Link>
          }
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlistItems.map((item) => (
            <CourseCard
              key={item._id}
              course={item.course}
              isWishlisted
              onToggleWishlist={() => removeMutation.mutate(item.course._id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default WishlistPage;
