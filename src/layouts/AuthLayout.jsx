import { Link, Outlet } from 'react-router-dom';
import { ROUTES } from '../constants/routes';

/**
 * Centered card layout used by login, register, forgot-password, and reset-password pages.
 */
const AuthLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-surface dark:bg-surface-darker">
      <header className="py-6 px-4 sm:px-8">
        <Link to={ROUTES.HOME} className="text-2xl font-black text-primary">
          LMS Platform
        </Link>
      </header>
      <div className="flex-1 flex items-center justify-center px-4 pb-12">
        <div className="w-full max-w-md card-surface p-8">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
