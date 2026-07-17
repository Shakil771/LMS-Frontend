import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { HiCheckCircle, HiXCircle } from 'react-icons/hi';
import { paymentApi } from '../api/paymentApi';
import Spinner from '../components/ui/Spinner';
import Button from '../components/ui/Button';
import { ROUTES } from '../constants/routes';

const PaymentSuccessPage = () => {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const [status, setStatus] = useState('confirming');
  const [course, setCourse] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (!sessionId) {
      setStatus('error');
      setErrorMessage('Missing checkout session.');
      return;
    }

    paymentApi
      .confirmPayment(sessionId)
      .then((res) => {
        setCourse(res.data.course);
        setStatus('success');
      })
      .catch((err) => {
        setStatus('error');
        setErrorMessage(err.response?.data?.message || 'Could not confirm payment.');
      });
  }, [sessionId]);

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      {status === 'confirming' && (
        <>
          <Spinner size="lg" />
          <p className="mt-4 text-ink-muted">Confirming your payment...</p>
        </>
      )}
      {status === 'success' && (
        <>
          <HiCheckCircle className="h-20 w-20 text-success" />
          <h1 className="mt-4 text-2xl font-black">Payment Successful!</h1>
          <p className="mt-2 text-ink-muted">
            You&apos;re now enrolled in <span className="font-semibold">{course?.title}</span>.
          </p>
          <div className="mt-6 flex gap-3">
            <Link to={ROUTES.COURSE_LEARN(course?.slug)}>
              <Button>Start Learning</Button>
            </Link>
            <Link to={ROUTES.MY_COURSES}>
              <Button variant="outline">My Courses</Button>
            </Link>
          </div>
        </>
      )}
      {status === 'error' && (
        <>
          <HiXCircle className="h-20 w-20 text-danger" />
          <h1 className="mt-4 text-2xl font-black">Something went wrong</h1>
          <p className="mt-2 text-ink-muted">{errorMessage}</p>
          <Link to={ROUTES.COURSES}>
            <Button className="mt-6">Browse Courses</Button>
          </Link>
        </>
      )}
    </div>
  );
};

export default PaymentSuccessPage;
