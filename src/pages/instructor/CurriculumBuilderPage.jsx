import { useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { HiOutlineChevronDown, HiOutlineClipboardCheck, HiOutlineCloudUpload, HiOutlineDocumentText, HiOutlinePlus, HiOutlineTrash } from 'react-icons/hi';

import { courseApi, sectionApi, lessonApi } from '../../api/courseApi';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Modal from '../../components/ui/Modal';
import Spinner from '../../components/ui/Spinner';
import { useDisclosure } from '../../hooks/useDisclosure';
import { formatDuration } from '../../utils/formatters';
import { HiOutlinePlayCircle } from 'react-icons/hi2';

const LESSON_TYPE_OPTIONS = [
  { value: 'video', label: 'Video' },
  { value: 'pdf', label: 'PDF' },
  { value: 'article', label: 'Article' },
];

const LessonRow = ({ lesson, courseId }) => {
  const queryClient = useQueryClient();
  const videoInputRef = useRef(null);
  const pdfInputRef = useRef(null);
  const [uploadProgress, setUploadProgress] = useState(0);

  const invalidate = () => queryClient.invalidateQueries({ queryKey: ['course-full', courseId] });

  const uploadVideoMutation = useMutation({
    mutationFn: (formData) =>
      lessonApi.uploadVideo(lesson._id, formData, (evt) => {
        setUploadProgress(Math.round((evt.loaded * 100) / evt.total));
      }),
    onSuccess: () => {
      toast.success('Video uploaded');
      setUploadProgress(0);
      invalidate();
    },
    onError: () => {
      toast.error('Video upload failed');
      setUploadProgress(0);
    },
  });

  const uploadPdfMutation = useMutation({
    mutationFn: (formData) => lessonApi.uploadPdf(lesson._id, formData),
    onSuccess: () => {
      toast.success('PDF uploaded');
      invalidate();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: () => lessonApi.delete(lesson._id),
    onSuccess: () => {
      toast.success('Lesson deleted');
      invalidate();
    },
  });

  const Icon = lesson.type === 'video' ? HiOutlinePlayCircle : lesson.type === 'quiz' ? HiOutlineClipboardCheck : HiOutlineDocumentText;

  return (
    <div className="flex items-center gap-3 px-4 py-3 border-t border-gray-100 dark:border-gray-800">
      <Icon className="h-4 w-4 text-gray-400 flex-shrink-0" />
      <span className="flex-1 text-sm truncate">{lesson.title}</span>
      {lesson.video?.durationSeconds > 0 && (
        <span className="text-xs text-ink-muted">{formatDuration(lesson.video.durationSeconds)}</span>
      )}

      {lesson.type === 'video' && (
        <>
          <input ref={videoInputRef} type="file" accept="video/*" className="hidden" onChange={(e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            const formData = new FormData();
            formData.append('video', file);
            uploadVideoMutation.mutate(formData);
          }} />
          {uploadProgress > 0 ? (
            <span className="text-xs font-semibold text-primary">{uploadProgress}%</span>
          ) : (
            <button onClick={() => videoInputRef.current?.click()} className="text-xs font-semibold text-primary" title="Upload video">
              <HiOutlineCloudUpload className="h-4 w-4" />
            </button>
          )}
        </>
      )}

      {lesson.type === 'pdf' && (
        <>
          <input ref={pdfInputRef} type="file" accept="application/pdf" className="hidden" onChange={(e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            const formData = new FormData();
            formData.append('pdf', file);
            uploadPdfMutation.mutate(formData);
          }} />
          <button onClick={() => pdfInputRef.current?.click()} className="text-xs font-semibold text-primary" title="Upload PDF">
            <HiOutlineCloudUpload className="h-4 w-4" />
          </button>
        </>
      )}

      <button onClick={() => deleteMutation.mutate()} className="text-danger" title="Delete lesson">
        <HiOutlineTrash className="h-4 w-4" />
      </button>
    </div>
  );
};

const CurriculumBuilderPage = () => {
  const { id: courseId } = useParams();
  const [openSections, setOpenSections] = useState({});
  const sectionModal = useDisclosure();
  const lessonModal = useDisclosure();
  const [activeSectionId, setActiveSectionId] = useState(null);
  const [sectionTitle, setSectionTitle] = useState('');
  const [lessonForm, setLessonForm] = useState({ title: '', type: 'video', isPreview: false });

  const { data: coursesData, isLoading } = useQuery({
    queryKey: ['instructor-courses-all'],
    queryFn: () => courseApi.getInstructorCourses({ limit: 100 }),
  });
  const course = coursesData?.data?.courses?.find((c) => c._id === courseId);

  const { data: fullCourseData, refetch } = useQuery({
    queryKey: ['course-full', courseId, course?.slug],
    queryFn: () => courseApi.getBySlug(course.slug),
    enabled: !!course?.slug,
  });

  const sections = fullCourseData?.data?.course?.sections || [];

  const createSectionMutation = useMutation({
    mutationFn: (title) => sectionApi.create(courseId, { title }),
    onSuccess: () => {
      toast.success('Section created');
      refetch();
      sectionModal.close();
      setSectionTitle('');
    },
  });

  const deleteSectionMutation = useMutation({
    mutationFn: (sectionId) => sectionApi.delete(sectionId),
    onSuccess: () => {
      toast.success('Section deleted');
      refetch();
    },
  });

  const createLessonMutation = useMutation({
    mutationFn: (data) => lessonApi.create(activeSectionId, data),
    onSuccess: () => {
      toast.success('Lesson created');
      refetch();
      lessonModal.close();
      setLessonForm({ title: '', type: 'video', isPreview: false });
    },
  });

  const toggleSection = (id) => setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }));

  if (isLoading) return <Spinner fullPage />;

  return (
    <div className="max-w-3xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-black">Curriculum: {course?.title}</h1>
        <Button onClick={sectionModal.open}>
          <HiOutlinePlus className="h-4 w-4" /> Add Section
        </Button>
      </div>

      <div className="space-y-4">
        {sections.map((section) => (
          <div key={section._id} className="card-surface overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 bg-gray-50 dark:bg-surface-dark">
              <button onClick={() => toggleSection(section._id)} className="flex items-center gap-2 font-bold text-sm flex-1 text-left">
                <HiOutlineChevronDown className={`h-4 w-4 transition-transform ${openSections[section._id] ? 'rotate-180' : ''}`} />
                {section.title}
              </button>
              <button
                onClick={() => {
                  setActiveSectionId(section._id);
                  lessonModal.open();
                }}
                className="text-xs font-semibold text-primary mr-3"
              >
                + Add Lesson
              </button>
              <button onClick={() => deleteSectionMutation.mutate(section._id)} className="text-danger">
                <HiOutlineTrash className="h-4 w-4" />
              </button>
            </div>
            {openSections[section._id] && (
              <div>
                {section.lessons.length === 0 ? (
                  <p className="px-4 py-3 text-sm text-ink-muted">No lessons yet.</p>
                ) : (
                  section.lessons.map((lesson) => <LessonRow key={lesson._id} lesson={lesson} courseId={courseId} />)
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      <Modal isOpen={sectionModal.isOpen} onClose={sectionModal.close} title="New Section">
        <Input label="Section Title" value={sectionTitle} onChange={(e) => setSectionTitle(e.target.value)} placeholder="e.g. Getting Started" />
        <Button
          fullWidth
          className="mt-4"
          onClick={() => createSectionMutation.mutate(sectionTitle)}
          isLoading={createSectionMutation.isPending}
          disabled={!sectionTitle.trim()}
        >
          Create Section
        </Button>
      </Modal>

      <Modal isOpen={lessonModal.isOpen} onClose={lessonModal.close} title="New Lesson">
        <div className="space-y-4">
          <Input
            label="Lesson Title"
            value={lessonForm.title}
            onChange={(e) => setLessonForm({ ...lessonForm, title: e.target.value })}
            placeholder="e.g. Introduction to React"
          />
          <Select
            label="Lesson Type"
            options={LESSON_TYPE_OPTIONS}
            value={lessonForm.type}
            onChange={(e) => setLessonForm({ ...lessonForm, type: e.target.value })}
          />
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={lessonForm.isPreview}
              onChange={(e) => setLessonForm({ ...lessonForm, isPreview: e.target.checked })}
            />
            Allow free preview (visible to non-enrolled students)
          </label>
          <Button
            fullWidth
            onClick={() => createLessonMutation.mutate(lessonForm)}
            isLoading={createLessonMutation.isPending}
            disabled={!lessonForm.title.trim()}
          >
            Create Lesson
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default CurriculumBuilderPage;
