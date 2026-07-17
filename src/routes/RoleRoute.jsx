import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { ROUTES } from '../constants/routes';
import Spinner from '../components/ui/Spinner';

/**
 * Restricts nested routes to one or more roles. Must be used inside a ProtectedRoute
 * (or after auth has already been confirmed) since it assumes `user` is populated.
 * @param {string[]} allowedRoles
 */
const RoleRoute = ({ allowedRoles }) => {
  const { user, isInitializing } = useAuth();

  if (isInitializing) return <Spinner fullPage />;

  if (!user || !allowedRoles.includes(user.role)) {
    return <Navigate to={ROUTES.HOME} replace />;
  }

  return <Outlet />;
};

export default RoleRoute;
