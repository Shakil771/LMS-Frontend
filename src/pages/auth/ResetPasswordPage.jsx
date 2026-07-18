import { useForm } from 'react-hook-form';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useState } from 'react';
import { authApi } from '../../api/authApi';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { ROUTES } from '../../constants/routes';

const ResetPasswordPage = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const onSubmit = async ({ newPassword }) => {
    if (!token) {
      toast.error('Missing reset token');
      return;
    }
    setIsLoading(true);
    try {
      const res = await authApi.resetPassword({ token, newPassword });
      toast.success(res.message);
      navigate(ROUTES.LOGIN);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to reset password');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-black text-center">Set a new password</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5">
        <Input
          label="New password"
          type="password"
          placeholder="At least 8 characters"
          error={errors.newPassword?.message}
          {...register('newPassword', {
            required: 'New password is required',
            minLength: { value: 8, message: 'Password must be at least 8 characters' },
            validate: {
              hasNumber: (v) => /\d/.test(v) || 'Must contain at least one number',
              hasLetter: (v) => /[A-Za-z]/.test(v) || 'Must contain at least one letter',
            },
          })}
        />
        <Input
          label="Confirm new password"
          type="password"
          placeholder="Re-enter your new password"
          error={errors.confirmPassword?.message}
          {...register('confirmPassword', {
            required: 'Please confirm your password',
            validate: (v) => v === watch('newPassword') || 'Passwords do not match',
          })}
        />
        <Button type="submit" fullWidth isLoading={isLoading}>
          Reset password
        </Button>
      </form>
      <p className="mt-6 text-center text-sm">
        <Link to={ROUTES.LOGIN} className="font-semibold text-primary hover:underline">
          Back to login
        </Link>
      </p>
    </div>
  );
};

export default ResetPasswordPage;
