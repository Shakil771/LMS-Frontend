import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { HiOutlineSearch, HiOutlineShoppingCart, HiOutlineBell, HiMenu, HiX, HiOutlineSun, HiOutlineMoon } from 'react-icons/hi';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../contexts/ThemeContext';
import { ROUTES } from '../../constants/routes';
import { ROLES } from '../../constants/roles';
import Avatar from '../ui/Avatar';
import UserMenu from './UserMenu';

/**
 * Primary site navigation bar. Shows role-aware links and search once authenticated.
 */
const Navbar = () => {
  const { user, isAuthenticated } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`${ROUTES.COURSES}?search=${encodeURIComponent(searchTerm)}`);
    setIsMobileOpen(false);
  };

  const dashboardLink =
    user?.role === ROLES.ADMIN
      ? ROUTES.ADMIN_DASHBOARD
      : user?.role === ROLES.INSTRUCTOR
      ? ROUTES.INSTRUCTOR_DASHBOARD
      : ROUTES.MY_COURSES;

  return (
    <header className="sticky top-0 z-40 bg-white dark:bg-surface-dark border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center gap-4">
        <Link to={ROUTES.HOME} className="flex items-center gap-2 flex-shrink-0">
          <span className="text-2xl font-black text-primary">LMS</span>
          <span className="hidden sm:inline text-xl font-bold text-ink-light dark:text-ink-dark">Platform</span>
        </Link>

        <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-xl">
          <div className="relative w-full">
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search for courses..."
              className="w-full rounded-full border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-surface-darker pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400"
            />
            <HiOutlineSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          </div>
        </form>

        <div className="hidden md:flex items-center gap-3 ml-auto">
          <Link to={ROUTES.COURSES} className="text-sm font-semibold text-ink-light dark:text-ink-dark hover:text-primary">
            Browse Courses
          </Link>

          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            {theme === 'dark' ? <HiOutlineSun className="h-5 w-5" /> : <HiOutlineMoon className="h-5 w-5" />}
          </button>

          {isAuthenticated ? (
            <>
              <Link to={ROUTES.WISHLIST} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800" aria-label="Wishlist">
                <HiOutlineShoppingCart className="h-5 w-5" />
              </Link>
              <Link to={ROUTES.NOTIFICATIONS} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800" aria-label="Notifications">
                <HiOutlineBell className="h-5 w-5" />
              </Link>
              <UserMenu user={user} dashboardLink={dashboardLink} />
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link to={ROUTES.LOGIN} className="btn-outline">
                Log in
              </Link>
              <Link to={ROUTES.REGISTER} className="btn-primary">
                Sign up
              </Link>
            </div>
          )}
        </div>

        <button className="md:hidden ml-auto p-2" onClick={() => setIsMobileOpen((prev) => !prev)} aria-label="Toggle menu">
          {isMobileOpen ? <HiX className="h-6 w-6" /> : <HiMenu className="h-6 w-6" />}
        </button>
      </div>

      {isMobileOpen && (
        <div className="md:hidden border-t border-gray-200 dark:border-gray-800 px-4 py-4 space-y-3">
          <form onSubmit={handleSearch}>
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search for courses..."
              className="input-field"
            />
          </form>
          <Link to={ROUTES.COURSES} className="block py-2 font-semibold" onClick={() => setIsMobileOpen(false)}>
            Browse Courses
          </Link>
          {isAuthenticated ? (
            <>
              <Link to={dashboardLink} className="block py-2 font-semibold" onClick={() => setIsMobileOpen(false)}>
                Dashboard
              </Link>
              <Link to={ROUTES.PROFILE} className="block py-2 font-semibold" onClick={() => setIsMobileOpen(false)}>
                Profile
              </Link>
            </>
          ) : (
            <div className="flex gap-2 pt-2">
              <Link to={ROUTES.LOGIN} className="btn-outline flex-1 justify-center" onClick={() => setIsMobileOpen(false)}>
                Log in
              </Link>
              <Link to={ROUTES.REGISTER} className="btn-primary flex-1 justify-center" onClick={() => setIsMobileOpen(false)}>
                Sign up
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
