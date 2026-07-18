import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useEffect, useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { ROUTES } from '../../constants/routes';
import { Eye, EyeOff } from 'lucide-react';

const RegisterPage = () => {
  const { register: registerUser, isAuthenticated, isLoading } = useAuth();

  const navigate = useNavigate();
  const [role, setRole] = useState('student');
  const [response, setResponse] = useState(null);

  const [showPassword, setShowPassword] = useState(false); // State for password visibility
  const [showConfirmPassword, setShowConfirmPassword] = useState(false); // State for password visibility

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    const result = await registerUser({ ...data, role });
    setResponse(result);
    console.log(result)
    if (result.meta.requestStatus === 'fulfilled') {
      toast.success('Account created! Please check your email to verify your account.');
      
    } else {
      toast.error(result.payload || 'Registration failed');
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      navigate(ROUTES.HOME, { replace: true });
    }
  }, [isAuthenticated, navigate]);

  return (
    <div>
      <div>
        {response ? (
          <>
            <h1 className="text-lg font-bold text-black">Check your email!</h1>
            <p className="text-gray-800">
              We've sent a verification link to <strong>{response?.payload?.email}</strong>. Please follow the instructions to verify your account.
            </p>
            <Link to="/login" className="text-blue-700 underline">
              Back to Login
            </Link>
          </>
        ) : (
          <div>
            <h1 className="text-2xl font-black text-center">Create your account</h1>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setRole('student')}
                className={`p-3 rounded-lg border-2 text-sm font-bold transition-colors ${role === 'student' ? 'border-primary bg-primary-50 text-primary dark:bg-primary-900/30' : 'border-gray-200 dark:border-gray-700'
                  }`}
              >
                I&apos;m a Student
              </button>
              <button
                type="button"
                onClick={() => setRole('instructor')}
                className={`p-3 rounded-lg border-2 text-sm font-bold transition-colors ${role === 'instructor' ? 'border-primary bg-primary-50 text-primary dark:bg-primary-900/30' : 'border-gray-200 dark:border-gray-700'
                  }`}
              >
                I&apos;m an Instructor
              </button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5">
              <Input
                label="Full name"
                placeholder="Jane Doe"
                error={errors.name?.message}
                {...register('name', { required: 'Name is required', minLength: { value: 2, message: 'Name is too short' } })}
              />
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
              <div className='relative'>
                <Input
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 pr-12" // Add padding for the eye icon
                  label="Password"
                  type={showPassword ? "text" : "password"} // Toggle type based on showPassword state
                  placeholder="At least 8 characters"
                  error={errors.password?.message}
                  {...register('password', {
                    required: 'Password is required',
                    minLength: { value: 8, message: 'Password must be at least 8 characters' },
                    validate: {
                      hasNumber: (v) => /\d/.test(v) || 'Must contain at least one number',
                      hasLetter: (v) => /[A-Za-z]/.test(v) || 'Must contain at least one letter',
                    },
                  })}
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

              <div className='relative'>
                <Input
                  label="Confirm password"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 pr-12" // Add padding for the eye icon
                  type={showConfirmPassword ? "text" : "password"} // Toggle type based on showPassword state
                  placeholder="Re-enter your password"
                  error={errors.confirmPassword?.message}
                  {...register('confirmPassword', {
                    required: 'Please confirm your password',
                    validate: (v) => v === watch('password') || 'Passwords do not match',
                  })}
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)} // Toggle showPassword state
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-600 hover:font-bold pt-6"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />} {/* Eye icon */}
                </button>
              </div>

              <Button type="submit" fullWidth isLoading={isLoading}>
                Create account
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-ink-muted">
              Already have an account?{' '}
              <Link to={ROUTES.LOGIN} className="font-semibold text-primary hover:underline">
                Log in
              </Link>
            </p>
          </div>

        )}
      </div>
    </div>
  );
};

export default RegisterPage;
