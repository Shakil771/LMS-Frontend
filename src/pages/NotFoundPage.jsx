import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import { ROUTES } from '../constants/routes';

const NotFoundPage = () => (
  <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
    <span className="text-8xl font-black text-primary">404</span>
    <h1 className="mt-4 text-2xl font-bold">Page not found</h1>
    <p className="mt-2 text-ink-muted max-w-sm">The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
    <Link to={ROUTES.HOME}>
      <Button className="mt-6">Back to Home</Button>
    </Link>
  </div>
);

export default NotFoundPage;
