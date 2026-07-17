import { useForm, useFieldArray } from 'react-hook-form';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { HiOutlinePlus, HiOutlineTrash, HiOutlineCloudUpload } from 'react-icons/hi';
import { courseApi } from '../../api/courseApi';
import { categoryApi } from '../../api/categoryApi';
import Input from '../../components/ui/Input';
import Textarea from '../../components/ui/Textarea';
import Select from '../../components/ui/Select';
import Button from '../../components/ui/Button';
import Spinner from '../../components/ui/Spinner';
import { ROUTES } from '../../constants/routes';

const LEVEL_OPTIONS = [
  { value: 'beginner', label: 'Beginner' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'advanced', label: 'Advanced' },
  { value: 'all-levels', label: 'All Levels' },
];

const DynamicListField = ({ label, name, control, register, defaultText }) => {
  const { fields, append, remove } = useFieldArray({ control, name });

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="text-sm font-semibold">{label}</label>
        <button type="button" onClick={() => append({ value: '' })} className="text-xs font-semibold text-primary flex items-center gap-1">
          <HiOutlinePlus className="h-3.5 w-3.5" /> Add
        </button>
      </div>
      <div className="space-y-2">
        {fields.map((field, index) => (
          <div key={field.id} className="flex gap-2">
            <input
              {...register(`${name}.${index}.value`)}
              placeholder={defaultText}
              className="input-field flex-1"
            />
            <button type="button" onClick={() => remove(index)} className="p-2 text-danger">
              <HiOutlineTrash className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

const CourseEditorPage = () => {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const thumbnailInputRef = useRef(null);
  const trailerInputRef = useRef(null);
  const [thumbnailPreview, setThumbnailPreview] = useState(null);

  const { data: categoriesData } = useQuery({ queryKey: ['categories'], queryFn: () => categoryApi.getAll() });
  const categories = categoriesData?.data?.categories || [];

  const { data: coursesData } = useQuery({
    queryKey: ['instructor-courses'],
    queryFn: () => courseApi.getInstructorCourses({ limit: 100 }),
    enabled: isEdit,
  });
  const existingCourse = isEdit ? coursesData?.data?.courses.find((c) => c._id === id) : null;

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: '',
      subtitle: '',
      description: '',
      category: '',
      price: 0,
      discountPrice: 0,
      level: 'all-levels',
      language: 'English',
      requirements: [{ value: '' }],
      whatYouWillLearn: [{ value: '' }],
      targetAudience: [{ value: '' }],
    },
  });

  useEffect(() => {
    if (existingCourse) {
      reset({
        title: existingCourse.title,
        subtitle: existingCourse.subtitle,
        description: existingCourse.description,
        category: existingCourse.category?._id,
        price: existingCourse.price,
        discountPrice: existingCourse.discountPrice,
        level: existingCourse.level,
        language: existingCourse.language,
        requirements: (existingCourse.requirements || ['']).map((v) => ({ value: v })),
        whatYouWillLearn: (existingCourse.whatYouWillLearn || ['']).map((v) => ({ value: v })),
        targetAudience: (existingCourse.targetAudience || ['']).map((v) => ({ value: v })),
      });
      setThumbnailPreview(existingCourse.thumbnail?.url);
    }
  }, [existingCourse, reset]);

  const saveMutation = useMutation({
    mutationFn: (payload) => (isEdit ? courseApi.update(id, payload) : courseApi.create(payload)),
    onSuccess: (res) => {
      toast.success(isEdit ? 'Course updated' : 'Course created as draft');
      queryClient.invalidateQueries({ queryKey: ['instructor-courses'] });
      if (!isEdit) navigate(ROUTES.INSTRUCTOR_COURSE_CURRICULUM(res.data.course._id));
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed to save course'),
  });

  const thumbnailMutation = useMutation({
    mutationFn: (formData) => courseApi.uploadThumbnail(id, formData),
    onSuccess: () => {
      toast.success('Thumbnail uploaded');
      queryClient.invalidateQueries({ queryKey: ['instructor-courses'] });
    },
  });

  const trailerMutation = useMutation({
    mutationFn: (formData) => courseApi.uploadTrailer(id, formData),
    onSuccess: () => toast.success('Trailer uploaded'),
  });

  const onSubmit = (data) => {
    saveMutation.mutate({
      ...data,
      price: Number(data.price),
      discountPrice: Number(data.discountPrice) || 0,
      requirements: data.requirements.map((r) => r.value).filter(Boolean),
      whatYouWillLearn: data.whatYouWillLearn.map((r) => r.value).filter(Boolean),
      targetAudience: data.targetAudience.map((r) => r.value).filter(Boolean),
    });
  };

  const handleThumbnailChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setThumbnailPreview(URL.createObjectURL(file));
    const formData = new FormData();
    formData.append('thumbnail', file);
    thumbnailMutation.mutate(formData);
  };

  const handleTrailerChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('trailer', file);
    trailerMutation.mutate(formData);
  };

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-black mb-6">{isEdit ? 'Edit Course' : 'Create New Course'}</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <Input label="Course Title" error={errors.title?.message} {...register('title', { required: 'Title is required', minLength: { value: 5, message: 'Too short' } })} />
        <Input label="Subtitle" {...register('subtitle')} />
        <Textarea
          label="Description"
          rows={6}
          error={errors.description?.message}
          {...register('description', { required: 'Description is required', minLength: { value: 50, message: 'Must be at least 50 characters' } })}
        />

        <div className="grid grid-cols-2 gap-4">
          <Select
            label="Category"
            placeholder="Select a category"
            options={categories.map((c) => ({ value: c._id, label: c.name }))}
            error={errors.category?.message}
            {...register('category', { required: 'Category is required' })}
          />
          <Select label="Level" options={LEVEL_OPTIONS} {...register('level')} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Input label="Price (USD)" type="number" step="0.01" min="0" error={errors.price?.message} {...register('price', { required: true, min: 0 })} />
          <Input label="Discount Price (optional)" type="number" step="0.01" min="0" {...register('discountPrice')} />
        </div>

        <Input label="Language" {...register('language')} />

        <DynamicListField label="What students will learn" name="whatYouWillLearn" control={control} register={register} defaultText="e.g. Build a full-stack app with React" />
        <DynamicListField label="Requirements" name="requirements" control={control} register={register} defaultText="e.g. Basic JavaScript knowledge" />
        <DynamicListField label="Target Audience" name="targetAudience" control={control} register={register} defaultText="e.g. Beginner web developers" />

        <Button type="submit" isLoading={saveMutation.isPending}>
          {isEdit ? 'Save Changes' : 'Create Course'}
        </Button>
      </form>

      {isEdit && (
        <div className="mt-10 space-y-6">
          <div className="card-surface p-6">
            <h2 className="font-bold mb-3">Thumbnail</h2>
            {thumbnailPreview && <img src={thumbnailPreview} alt="thumbnail" className="w-64 aspect-video object-cover rounded-lg mb-3" />}
            <input ref={thumbnailInputRef} type="file" accept="image/*" className="hidden" onChange={handleThumbnailChange} />
            <Button variant="outline" onClick={() => thumbnailInputRef.current?.click()} isLoading={thumbnailMutation.isPending}>
              <HiOutlineCloudUpload className="h-4 w-4" /> Upload Thumbnail
            </Button>
          </div>

          <div className="card-surface p-6">
            <h2 className="font-bold mb-3">Trailer Video</h2>
            <input ref={trailerInputRef} type="file" accept="video/*" className="hidden" onChange={handleTrailerChange} />
            <Button variant="outline" onClick={() => trailerInputRef.current?.click()} isLoading={trailerMutation.isPending}>
              <HiOutlineCloudUpload className="h-4 w-4" /> Upload Trailer
            </Button>
          </div>

          <Link to={ROUTES.INSTRUCTOR_COURSE_CURRICULUM(id)} className="btn-primary inline-flex">
            Manage Curriculum &rarr;
          </Link>
        </div>
      )}
    </div>
  );
};

export default CourseEditorPage;
