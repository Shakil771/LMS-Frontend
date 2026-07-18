import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { HiCheck, HiHeart, HiOutlineChevronDown, HiOutlineClipboardCheck, HiOutlineClock, HiOutlineDocumentText, HiOutlineGlobeAlt, HiOutlineHeart } from 'react-icons/hi';

import { HiOutlinePlay } from 'react-icons/hi2';

import { courseApi } from '../api/courseApi';
import { reviewApi } from '../api/reviewApi';
import { wishlistApi } from '../api/wishlistApi';
import { paymentApi } from '../api/paymentApi';
import Spinner from '../components/ui/Spinner';
import Rating from '../components/ui/Rating';
import Button from '../components/ui/Button';
import Avatar from '../components/ui/Avatar';
import { formatCurrency, formatDuration, formatDate } from '../utils/formatters';
import { useAuth } from '../hooks/useAuth';
import { ROUTES } from '../constants/routes';
import { ROLES } from '../constants/roles';

const LESSON_ICONS = {
  video: HiOutlinePlay,
  pdf: HiOutlineDocumentText,
  article: HiOutlineDocumentText,
  quiz: HiOutlineClipboardCheck,
  assignment: HiOutlineClipboardCheck,
};

const CourseDetailsPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const queryClient = useQueryClient();
  const [openSections, setOpenSections] = useState({});
  const [isEnrolling, setIsEnrolling] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ['course', slug],
    queryFn: () => courseApi.getBySlug(slug),
  });

  const course = data?.data?.course;
  const isEnrolled = data?.data?.isEnrolled;

  const { data: reviewsData } = useQuery({
    queryKey: ['reviews', course?._id],
    queryFn: () => reviewApi.getByCourse(course._id),
    enabled: !!course?._id,
  });

  const { data: wishlistData } = useQuery({
    queryKey: ['wishlist'],
    queryFn: () => wishlistApi.getMyWishlist(),
    enabled: isAuthenticated,
  });

  const isWishlisted = (wishlistData?.data?.wishlist || []).some((item) => item.course?._id === course?._id);

  const wishlistMutation = useMutation({
    mutationFn: () => (isWishlisted ? wishlistApi.remove(course._id) : wishlistApi.add(course._id)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['wishlist'] });
      toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist');
    },
  });

  const toggleSection = (id) => setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }));

  const handleEnroll = async () => {
    if (!isAuthenticated) {
      navigate(ROUTES.LOGIN, { state: { from: { pathname: ROUTES.COURSE_DETAILS(slug) } } });
      return;
    }
    setIsEnrolling(true);
    try {
      const res = await paymentApi.createCheckout(course._id);
      if (res.data.free) {
        toast.success('Enrolled successfully!');
        navigate(ROUTES.COURSE_LEARN(slug));
      } else {
        window.location.href = res.data.checkoutUrl;
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to start checkout');
    } finally {
      setIsEnrolling(false);
    }
  };

  if (isLoading) return <Spinner fullPage />;
  if (!course) return <div className="text-center py-20">Course not found.</div>;

  const effectivePrice = course.discountPrice > 0 ? course.discountPrice : course.price;
  const reviews = reviewsData?.data?.reviews || [];

  return (
    <div>
      <section className="bg-surface-dark text-white py-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-black">{course.title}</h1>
          <p className="mt-3 text-lg text-gray-300">{course.subtitle}</p>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
            <span className="text-amber-400 font-bold">{course.averageRating?.toFixed(1)}</span>
            <Rating value={course.averageRating || 0} size="sm" />
            <span className="text-gray-400">({course.totalReviews} ratings)</span>
            <span className="text-gray-400">{course.totalEnrollments} students</span>
          </div>
          <p className="mt-2 text-sm text-gray-400">
            Created by <span className="text-primary-200 font-semibold">{course.instructor?.name}</span>
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          {course.whatYouWillLearn?.length > 0 && (
            <div className="card-surface p-6">
              <h2 className="text-lg font-bold mb-4">What you&apos;ll learn</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {course.whatYouWillLearn.map((item, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm">
                    <HiCheck className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div>
            <h2 className="text-lg font-bold mb-4">Course content</h2>
            <div className="border border-gray-200 dark:border-gray-800 rounded-lg overflow-hidden">
              {(course.sections || []).map((section) => (
                <div key={section._id} className="border-b border-gray-200 dark:border-gray-800 last:border-0">
                  <button
                    onClick={() => toggleSection(section._id)}
                    className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 dark:bg-surface-dark text-left"
                  >
                    <span className="font-bold text-sm">{section.title}</span>
                    <HiOutlineChevronDown
                      className={`h-4 w-4 transition-transform ${openSections[section._id] ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {openSections[section._id] && (
                    <div className="divide-y divide-gray-100 dark:divide-gray-800">
                      {(section.lessons || []).map((lesson) => {
                        const Icon = LESSON_ICONS[lesson.type] || HiOutlineDocumentText;
                        return (
                          <div key={lesson._id} className="flex items-center justify-between px-4 py-3 text-sm">
                            <span className="flex items-center gap-2">
                              <Icon className="h-4 w-4 text-gray-400" />
                              {lesson.title}
                              {lesson.isPreview && (
                                <span className="text-xs text-primary font-semibold">(Preview)</span>
                              )}
                            </span>
                            {lesson.durationSeconds > 0 && (
                              <span className="text-xs text-ink-muted">{formatDuration(lesson.durationSeconds)}</span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {course.requirements?.length > 0 && (
            <div>
              <h2 className="text-lg font-bold mb-3">Requirements</h2>
              <ul className="list-disc list-inside text-sm space-y-1.5 text-ink-muted">
                {course.requirements.map((req, i) => (
                  <li key={i}>{req}</li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h2 className="text-lg font-bold mb-3">Description</h2>
            <p className="text-sm text-ink-muted whitespace-pre-line">{course.description}</p>
          </div>

          <div className="flex items-center gap-4 card-surface p-6">
            <Avatar src={course.instructor?.avatar?.url} name={course.instructor?.name} size="xl" />
            <div>
              <h3 className="font-bold">{course.instructor?.name}</h3>
              <p className="text-sm text-ink-muted">{course.instructor?.headline}</p>
              <p className="mt-2 text-sm text-ink-muted line-clamp-3">{course.instructor?.bio}</p>
            </div>
          </div>

          <div>
            <h2 className="text-lg font-bold mb-4">Student Reviews</h2>
            <div className="space-y-5">
              {reviews.length === 0 && <p className="text-sm text-ink-muted">No reviews yet.</p>}
              {reviews.map((review) => (
                <div key={review._id} className="flex gap-3">
                  <Avatar src={review.student?.avatar?.url} name={review.student?.name} size="md" />
                  <div>
                    <p className="font-semibold text-sm">{review.student?.name}</p>
                    <Rating value={review.rating} size="sm" />
                    <p className="mt-1 text-sm text-ink-muted">{review.comment}</p>
                    <p className="mt-1 text-xs text-gray-400">{formatDate(review.createdAt)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky purchase card */}
        <div className="lg:col-span-1">
          <div className="card-surface overflow-hidden sticky top-24">
            <div className="aspect-video bg-gray-100 dark:bg-gray-800">
              {course.thumbnail?.url && (
                <img src={course.thumbnail.url} alt={course.title} className="w-full h-full object-cover" />
              )}
            </div>
            <div className="p-6">
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black">{formatCurrency(effectivePrice)}</span>
                {course.discountPrice > 0 && course.discountPrice < course.price && (
                  <span className="text-sm text-ink-muted line-through">{formatCurrency(course.price)}</span>
                )}
              </div>

              {isEnrolled ? (
                <Link to={ROUTES.COURSE_LEARN(slug)}>
                  <Button fullWidth className="mt-4">
                    Go to Course
                  </Button>
                </Link>
              ) : (
                <Button fullWidth className="mt-4" onClick={handleEnroll} isLoading={isEnrolling}>
                  {effectivePrice === 0 ? 'Enroll for Free' : 'Buy Now'}
                </Button>
              )}

              {isAuthenticated && user?.role === ROLES.STUDENT && !isEnrolled && (
                <Button
                  fullWidth
                  variant="outline"
                  className="mt-3"
                  onClick={() => wishlistMutation.mutate()}
                  isLoading={wishlistMutation.isPending}
                >
                  {isWishlisted ? <HiHeart className="h-4 w-4 text-danger" /> : <HiOutlineHeart className="h-4 w-4" />}
                  {isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
                </Button>
              )}

              <div className="mt-6 space-y-2.5 text-sm">
                <div className="flex items-center gap-2 text-ink-muted">
                  <HiOutlineClock className="h-4 w-4" />
                  {formatDuration(course.totalDurationSeconds)} total
                </div>
                <div className="flex items-center gap-2 text-ink-muted">
                  <HiOutlineDocumentText className="h-4 w-4" />
                  {course.totalLessons} lessons
                </div>
                <div className="flex items-center gap-2 text-ink-muted">
                  <HiOutlineGlobeAlt className="h-4 w-4" />
                  {course.language}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetailsPage;
