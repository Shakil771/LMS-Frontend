import { useEffect, useMemo, useRef, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import ReactPlayer from 'react-player';
import toast from 'react-hot-toast';
import {
  HiOutlinePlayCircle,
  HiOutlineDocumentText,
  HiOutlineClipboardCheck,
  HiCheckCircle,
  HiOutlineDownload,
  HiOutlineChevronDown,
  HiOutlineArrowLeft,
  HiOutlineBadgeCheck,
} from 'react-icons/hi';
import { courseApi, lessonApi } from '../api/courseApi';
import { enrollmentApi } from '../api/enrollmentApi';
import Spinner from '../components/ui/Spinner';
import ProgressBar from '../components/ui/ProgressBar';
import Button from '../components/ui/Button';
import { ROUTES } from '../constants/routes';

const LESSON_ICONS = {
  video: HiOutlinePlayCircle,
  pdf: HiOutlineDocumentText,
  article: HiOutlineDocumentText,
  quiz: HiOutlineClipboardCheck,
  assignment: HiOutlineClipboardCheck,
};

const CourseLearnPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const playerRef = useRef(null);
  const [activeLessonId, setActiveLessonId] = useState(null);
  const [lessonDetail, setLessonDetail] = useState(null);
  const [openSections, setOpenSections] = useState({});
  const lastReportedTime = useRef(0);

  const { data: courseData, isLoading: courseLoading } = useQuery({
    queryKey: ['course', slug],
    queryFn: () => courseApi.getBySlug(slug),
  });
  const course = courseData?.data?.course;

  const { data: enrollmentData } = useQuery({
    queryKey: ['enrollment', course?._id],
    queryFn: () => enrollmentApi.getByCourse(course._id),
    enabled: !!course?._id,
  });
  const enrollment = enrollmentData?.data?.enrollment;

  const { data: continueWatchingData } = useQuery({
    queryKey: ['continue-watching', course?._id],
    queryFn: () => enrollmentApi.getContinueWatching(course._id),
    enabled: !!course?._id,
  });

  const allLessons = useMemo(
    () => (course?.sections || []).flatMap((s) => s.lessons.map((l) => ({ ...l, sectionId: s._id }))),
    [course]
  );

  // Set the initial active lesson: resume last watched, or default to the first lesson
  useEffect(() => {
    if (!activeLessonId && allLessons.length > 0) {
      const lastLessonId = continueWatchingData?.data?.lastWatchedLesson?._id;
      const initial = lastLessonId || allLessons[0]._id;
      setActiveLessonId(initial);
      const section = allLessons.find((l) => l._id === initial)?.sectionId;
      if (section) setOpenSections((prev) => ({ ...prev, [section]: true }));
    }
  }, [allLessons, continueWatchingData, activeLessonId]);

  useEffect(() => {
    if (!activeLessonId) return;
    lessonApi.getById(activeLessonId).then((res) => setLessonDetail(res.data.lesson));
  }, [activeLessonId]);

  const isLessonCompleted = (lessonId) =>
    enrollment?.lessonsProgress?.some((lp) => String(lp.lesson) === String(lessonId) && lp.isCompleted);

  const completeMutation = useMutation({
    mutationFn: (lessonId) => enrollmentApi.completeLesson(course._id, lessonId),
    onSuccess: (res) => {
      queryClient.setQueryData(['enrollment', course._id], { data: { enrollment: res.data.enrollment } });
      toast.success('Lesson marked as complete');
    },
  });

  const progressMutation = useMutation({
    mutationFn: ({ lessonId, watchedSeconds }) => enrollmentApi.updateProgress(course._id, { lessonId, watchedSeconds }),
  });

  const handleProgress = ({ playedSeconds }) => {
    // Throttle: only report progress every 10 seconds of playback
    if (playedSeconds - lastReportedTime.current > 10) {
      lastReportedTime.current = playedSeconds;
      progressMutation.mutate({ lessonId: activeLessonId, watchedSeconds: playedSeconds });
    }
  };

  const toggleSection = (id) => setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }));

  if (courseLoading || !course) return <Spinner fullPage />;

  const activeLesson = lessonDetail;

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-4rem)]">
      {/* Main content area */}
      <div className="flex-1 overflow-y-auto scrollbar-thin bg-black">
        <div className="flex items-center gap-3 px-4 py-3 bg-surface-dark text-white">
          <button onClick={() => navigate(ROUTES.MY_COURSES)} className="p-1">
            <HiOutlineArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="font-bold text-sm truncate">{course.title}</h1>
        </div>

        {activeLesson?.type === 'video' && activeLesson.video?.url && (
          <div className="aspect-video bg-black">
            <ReactPlayer
              ref={playerRef}
              url={activeLesson.video.url}
              width="100%"
              height="100%"
              controls
              playing
              onProgress={handleProgress}
              onEnded={() => completeMutation.mutate(activeLessonId)}
            />
          </div>
        )}

        {activeLesson?.type === 'pdf' && activeLesson.pdf?.url && (
          <div className="bg-white h-[70vh]">
            <iframe src={activeLesson.pdf.url} title={activeLesson.title} className="w-full h-full" />
          </div>
        )}

        {activeLesson?.type === 'article' && (
          <div className="bg-white dark:bg-surface-dark p-8 min-h-[50vh]">
            <div className="prose dark:prose-invert max-w-3xl mx-auto whitespace-pre-line">
              {activeLesson.articleContent}
            </div>
          </div>
        )}

        {activeLesson?.type === 'quiz' && (
          <div className="bg-white dark:bg-surface-dark p-8 min-h-[50vh] flex flex-col items-center justify-center text-center">
            <HiOutlineClipboardCheck className="h-16 w-16 text-primary" />
            <h2 className="mt-4 text-xl font-bold">{activeLesson.title}</h2>
            <p className="mt-2 text-sm text-ink-muted">Test your knowledge with this quiz.</p>
            <Link to={ROUTES.QUIZ_TAKE(activeLesson.quiz)}>
              <Button className="mt-6">Start Quiz</Button>
            </Link>
          </div>
        )}

        <div className="bg-white dark:bg-surface-dark p-6">
          <div className="max-w-3xl mx-auto flex items-center justify-between">
            <div>
              <h2 className="font-bold">{activeLesson?.title}</h2>
              {enrollment?.isCompleted && (
                <Link
                  to={ROUTES.CERTIFICATE(course._id)}
                  className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                >
                  <HiOutlineBadgeCheck className="h-4 w-4" />
                  View your certificate
                </Link>
              )}
            </div>
            {activeLessonId && !isLessonCompleted(activeLessonId) && (
              <Button onClick={() => completeMutation.mutate(activeLessonId)} isLoading={completeMutation.isPending}>
                Mark as Complete
              </Button>
            )}
          </div>

          {activeLesson?.resources?.length > 0 && (
            <div className="max-w-3xl mx-auto mt-6">
              <h3 className="font-bold text-sm mb-2">Resources</h3>
              <div className="space-y-2">
                {activeLesson.resources.map((r) => (
                  <a
                    key={r._id}
                    href={r.fileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-sm p-3 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800"
                  >
                    <HiOutlineDownload className="h-4 w-4 text-primary" />
                    {r.title}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Curriculum sidebar */}
      <aside className="w-full lg:w-96 flex-shrink-0 bg-white dark:bg-surface-dark border-l border-gray-200 dark:border-gray-800 overflow-y-auto scrollbar-thin">
        <div className="p-4 border-b border-gray-200 dark:border-gray-800">
          <ProgressBar value={enrollment?.progressPercentage || 0} showLabel />
        </div>
        {(course.sections || []).map((section) => (
          <div key={section._id} className="border-b border-gray-100 dark:border-gray-800">
            <button
              onClick={() => toggleSection(section._id)}
              className="w-full flex items-center justify-between px-4 py-3 text-left"
            >
              <span className="font-bold text-sm">{section.title}</span>
              <HiOutlineChevronDown
                className={`h-4 w-4 transition-transform ${openSections[section._id] ? 'rotate-180' : ''}`}
              />
            </button>
            {openSections[section._id] && (
              <div>
                {section.lessons.map((lesson) => {
                  const Icon = LESSON_ICONS[lesson.type] || HiOutlineDocumentText;
                  const completed = isLessonCompleted(lesson._id);
                  return (
                    <button
                      key={lesson._id}
                      onClick={() => setActiveLessonId(lesson._id)}
                      className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-left text-sm transition-colors ${
                        activeLessonId === lesson._id
                          ? 'bg-primary-50 dark:bg-primary-900/30 text-primary'
                          : 'hover:bg-gray-50 dark:hover:bg-gray-800'
                      }`}
                    >
                      {completed ? (
                        <HiCheckCircle className="h-4 w-4 text-success flex-shrink-0" />
                      ) : (
                        <Icon className="h-4 w-4 text-gray-400 flex-shrink-0" />
                      )}
                      <span className="line-clamp-1">{lesson.title}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </aside>
    </div>
  );
};

export default CourseLearnPage;
