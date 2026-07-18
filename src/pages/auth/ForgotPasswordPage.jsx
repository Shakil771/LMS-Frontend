import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { HiCheckCircle } from 'react-icons/hi';
import { authApi } from '../../api/authApi';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { ROUTES } from '../../constants/routes';

const ForgotPasswordPage = () => {
  const [isSent, setIsSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async ({ email }) => {
    setIsLoading(true);
    try {
      await authApi.forgotPassword(email);
      setIsSent(true);
    } finally {
      setIsLoading(false);
    }
  };

  if (isSent) {
    return (
      <div className="text-center">
        <HiCheckCircle className="h-16 w-16 text-success mx-auto" />
        <h2 className="mt-4 text-xl font-black">Check your email</h2>
        <p className="mt-2 text-sm text-ink-muted">
          If an account exists with that email, we&apos;ve sent a password reset link.
        </p>
        <Link to={ROUTES.LOGIN}>
          <Button variant="outline" className="mt-6">
            Back to Login
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-black text-center">Forgot your password?</h1>
      <p className="mt-2 text-sm text-ink-muted text-center">
        Enter your email address and we&apos;ll send you a link to reset your password.
      </p>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5">
        <Input
          label="Email address"
          type="email"
          placeholder="you@example.com"
          error={errors.email?.message}
          {...register('email', {
            required: 'Email is required',
            pattern: { value: /^\S+@\S+\.\S+$/, message: 'Please enter a valid email' },
          })}
        />
        <Button type="submit" fullWidth isLoading={isLoading}>
          Send reset link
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

export default ForgotPasswordPage;
