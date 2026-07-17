import { useForm } from 'react-hook-form';
import { useRef } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { HiOutlineCamera } from 'react-icons/hi';
import { userApi } from '../api/userApi';
import { useAuth } from '../hooks/useAuth';
import { setUser } from '../redux/slices/authSlice';
import { useDispatch } from 'react-redux';
import Input from '../components/ui/Input';
import Textarea from '../components/ui/Textarea';
import Button from '../components/ui/Button';
import Avatar from '../components/ui/Avatar';

const ProfilePage = () => {
  const { user } = useAuth();
  const dispatch = useDispatch();
  const fileInputRef = useRef(null);
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm({
    defaultValues: {
      name: user?.name || '',
      headline: user?.headline || '',
      bio: user?.bio || '',
      website: user?.socialLinks?.website || '',
      linkedin: user?.socialLinks?.linkedin || '',
      twitter: user?.socialLinks?.twitter || '',
      youtube: user?.socialLinks?.youtube || '',
    },
  });

  const updateMutation = useMutation({
    mutationFn: (data) =>
      userApi.updateProfile({
        name: data.name,
        headline: data.headline,
        bio: data.bio,
        socialLinks: {
          website: data.website,
          linkedin: data.linkedin,
          twitter: data.twitter,
          youtube: data.youtube,
        },
      }),
    onSuccess: (res) => {
      dispatch(setUser(res.data.user));
      toast.success('Profile updated successfully');
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed to update profile'),
  });

  const avatarMutation = useMutation({
    mutationFn: (formData) => userApi.updateAvatar(formData),
    onSuccess: (res) => {
      dispatch(setUser(res.data.user));
      toast.success('Avatar updated');
    },
    onError: () => toast.error('Failed to upload avatar'),
  });

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('avatar', file);
    avatarMutation.mutate(formData);
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-black mb-6">Profile</h1>

      <div className="flex items-center gap-4 mb-8">
        <div className="relative">
          <Avatar src={user?.avatar?.url} name={user?.name} size="xl" />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="absolute bottom-0 right-0 h-8 w-8 rounded-full bg-primary text-white flex items-center justify-center"
            aria-label="Change avatar"
          >
            <HiOutlineCamera className="h-4 w-4" />
          </button>
          <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
        </div>
        <div>
          <p className="font-bold">{user?.name}</p>
          <p className="text-sm text-ink-muted">{user?.email}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit((data) => updateMutation.mutate(data))} className="space-y-5">
        <Input label="Full name" error={errors.name?.message} {...register('name', { required: 'Name is required' })} />
        <Input label="Headline" placeholder="e.g. Senior Full Stack Developer" {...register('headline')} />
        <Textarea label="Bio" rows={4} {...register('bio')} />

        <div className="grid grid-cols-2 gap-4">
          <Input label="Website" placeholder="https://..." {...register('website')} />
          <Input label="LinkedIn" placeholder="https://linkedin.com/in/..." {...register('linkedin')} />
          <Input label="Twitter" placeholder="https://twitter.com/..." {...register('twitter')} />
          <Input label="YouTube" placeholder="https://youtube.com/..." {...register('youtube')} />
        </div>

        <Button type="submit" isLoading={updateMutation.isPending} disabled={!isDirty}>
          Save Changes
        </Button>
      </form>
    </div>
  );
};

export default ProfilePage;
