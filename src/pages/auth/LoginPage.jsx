import { useForm } from 'react-hook-form';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../../hooks/useAuth';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { ROUTES } from '../../constants/routes';
import { Eye, EyeOff } from 'lucide-react';
import { useEffect, useState } from 'react';

const LoginPage = () => {
  const { login, isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [showPassword, setShowPassword] = useState(false); // State for password visibility

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const from = location.state?.from?.pathname || ROUTES.HOME;

  const onSubmit = async (data) => {
    const result = await login(data);
    if (result.meta.requestStatus === 'fulfilled') {
      toast.success('Welcome back!');
      navigate(from, { replace: true });
    } else {
      toast.error(result.payload || 'Login failed');
    }
  };


  useEffect(() => {
    if (isAuthenticated) {
      navigate(ROUTES.HOME, { replace: true });
    }
  }, [isAuthenticated, navigate]);

  return (

    <div>
      <h1 className="text-2xl font-black text-center">Log in to LMS Platform</h1>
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
        <div>
          <div className='relative'>
            <Input
              className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 pr-12" // Add padding for the eye icon
              label="Password"
              type={showPassword ? "text" : "password"} // Toggle type based on showPassword state
              placeholder="enter your pass..."
              error={errors.password?.message}
              {...register('password', { required: 'Password is required' })}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)} // Toggle showPassword state
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-600 hover:font-bold pt-6"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />} {/* Eye icon */}
            </button>
          </div>
          <div className="text-right mt-1.5">
            <Link to={ROUTES.FORGOT_PASSWORD} className="text-xs font-semibold text-primary hover:underline">
              Forgot password?
            </Link>
          </div>
        </div>
        <Button type="submit" fullWidth isLoading={isLoading}>
          Log in
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-ink-muted">
        Don&apos;t have an account?{' '}
        <Link to={ROUTES.REGISTER} className="font-semibold text-primary hover:underline">
          Sign up
        </Link>
      </p>
    </div>

  );
};

export default LoginPage;
