import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { HiCheckCircle, HiXCircle } from 'react-icons/hi';
import { authApi } from '../../api/authApi';
import Spinner from '../../components/ui/Spinner';
import Button from '../../components/ui/Button';
import { ROUTES } from '../../constants/routes';

const VerifyEmailPage = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const [status, setStatus] = useState('verifying'); // verifying | success | error
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!token) {
      setStatus('error');
      setMessage('No verification token provided.');
      return;
    }

    authApi
      .verifyEmail(token)
      .then((res) => {
        setStatus('success');
        setMessage(res.message);
      })
      .catch((err) => {
        setStatus('error');
        setMessage(err.response?.data?.message || 'Verification link is invalid or has expired.');
      });
  }, [token]);

  return (
    <div className="text-center">
      {status === 'verifying' && (
        <>
          <Spinner size="lg" className="mx-auto" />
          <p className="mt-4 text-ink-muted">Verifying your email...</p>
        </>
      )}
      {status === 'success' && (
        <>
          <HiCheckCircle className="h-16 w-16 text-success mx-auto" />
          <h2 className="mt-4 text-xl font-black">Email Verified!</h2>
          <p className="mt-2 text-sm text-ink-muted">{message}</p>
          <Link to={ROUTES.LOGIN}>
            <Button className="mt-6">Go to Login</Button>
          </Link>
        </>
      )}
      {status === 'error' && (
        <>
          <HiXCircle className="h-16 w-16 text-danger mx-auto" />
          <h2 className="mt-4 text-xl font-black">Verification Failed</h2>
          <p className="mt-2 text-sm text-ink-muted">{message}</p>
          <Link to={ROUTES.LOGIN}>
            <Button variant="outline" className="mt-6">
              Back to Login
            </Button>
          </Link>
        </>
      )}
    </div>
  );
};

export default VerifyEmailPage;
