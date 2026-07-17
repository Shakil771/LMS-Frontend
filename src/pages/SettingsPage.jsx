import { useForm } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { HiOutlineSun, HiOutlineMoon } from 'react-icons/hi';
import { authApi } from '../api/authApi';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { useTheme } from '../contexts/ThemeContext';

const SettingsPage = () => {
  const { theme, toggleTheme } = useTheme();
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm();

  const changePasswordMutation = useMutation({
    mutationFn: (data) => authApi.changePassword(data),
    onSuccess: () => {
      toast.success('Password changed successfully');
      reset();
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed to change password'),
  });

  return (
    <div className="max-w-2xl space-y-10">
      <div>
        <h1 className="text-2xl font-black mb-6">Settings</h1>

        <div className="card-surface p-6">
          <h2 className="font-bold mb-4">Appearance</h2>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-sm">Dark Mode</p>
              <p className="text-xs text-ink-muted">Switch between light and dark theme</p>
            </div>
            <button
              onClick={toggleTheme}
              className="h-10 w-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center"
            >
              {theme === 'dark' ? <HiOutlineMoon className="h-5 w-5" /> : <HiOutlineSun className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      <div className="card-surface p-6">
        <h2 className="font-bold mb-4">Change Password</h2>
        <form onSubmit={handleSubmit((data) => changePasswordMutation.mutate(data))} className="space-y-4">
          <Input
            label="Current password"
            type="password"
            error={errors.currentPassword?.message}
            {...register('currentPassword', { required: 'Current password is required' })}
          />
          <Input
            label="New password"
            type="password"
            error={errors.newPassword?.message}
            {...register('newPassword', {
              required: 'New password is required',
              minLength: { value: 8, message: 'Must be at least 8 characters' },
              validate: {
                hasNumber: (v) => /\d/.test(v) || 'Must contain at least one number',
                hasLetter: (v) => /[A-Za-z]/.test(v) || 'Must contain at least one letter',
                different: (v) => v !== watch('currentPassword') || 'Must be different from current password',
              },
            })}
          />
          <Button type="submit" isLoading={changePasswordMutation.isPending}>
            Update Password
          </Button>
        </form>
      </div>
    </div>
  );
};

export default SettingsPage;
