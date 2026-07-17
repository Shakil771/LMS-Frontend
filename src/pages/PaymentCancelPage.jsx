import { Link, useSearchParams } from 'react-router-dom';
import { HiOutlineExclamationCircle } from 'react-icons/hi';
import Button from '../components/ui/Button';
import { ROUTES } from '../constants/routes';

const PaymentCancelPage = () => {
  const [searchParams] = useSearchParams();
  const courseId = searchParams.get('courseId');

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <HiOutlineExclamationCircle className="h-20 w-20 text-warning" />
      <h1 className="mt-4 text-2xl font-black">Payment Cancelled</h1>
      <p className="mt-2 text-ink-muted max-w-sm">
        Your payment was not completed. No charges were made. You can try again anytime.
      </p>
      <div className="mt-6 flex gap-3">
        <Link to={ROUTES.COURSES}>
          <Button variant="outline">Browse Courses</Button>
        </Link>
        {courseId && (
          <Link to={ROUTES.HOME}>
            <Button>Try Again</Button>
          </Link>
        )}
      </div>
    </div>
  );
};

export default PaymentCancelPage;
