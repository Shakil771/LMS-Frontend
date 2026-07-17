import { NavLink } from 'react-router-dom';
import {
  HiOutlineViewGrid,
  HiOutlineBookOpen,
  HiOutlineAcademicCap,
  HiOutlineCurrencyDollar,
  HiOutlineUsers,
  HiOutlineCollection,
  HiOutlineCreditCard,
  HiOutlineBadgeCheck,
  HiOutlineHeart,
  HiOutlineCog,
  HiOutlinePlusCircle,
} from 'react-icons/hi';
import { ROLES } from '../../constants/roles';
import { ROUTES } from '../../constants/routes';
import { cn } from '../../utils/cn';

const NAV_ITEMS = {
  [ROLES.STUDENT]: [
    { label: 'My Courses', to: ROUTES.MY_COURSES, icon: HiOutlineBookOpen },
    { label: 'Wishlist', to: ROUTES.WISHLIST, icon: HiOutlineHeart },
    { label: 'Settings', to: ROUTES.SETTINGS, icon: HiOutlineCog },
  ],
  [ROLES.INSTRUCTOR]: [
    { label: 'Dashboard', to: ROUTES.INSTRUCTOR_DASHBOARD, icon: HiOutlineViewGrid },
    { label: 'My Courses', to: ROUTES.INSTRUCTOR_COURSES, icon: HiOutlineBookOpen },
    { label: 'Create Course', to: ROUTES.INSTRUCTOR_COURSE_NEW, icon: HiOutlinePlusCircle },
    { label: 'Earnings', to: ROUTES.INSTRUCTOR_EARNINGS, icon: HiOutlineCurrencyDollar },
    { label: 'Settings', to: ROUTES.SETTINGS, icon: HiOutlineCog },
  ],
  [ROLES.ADMIN]: [
    { label: 'Dashboard', to: ROUTES.ADMIN_DASHBOARD, icon: HiOutlineViewGrid },
    { label: 'Users', to: ROUTES.ADMIN_USERS, icon: HiOutlineUsers },
    { label: 'Courses', to: ROUTES.ADMIN_COURSES, icon: HiOutlineBookOpen },
    { label: 'Categories', to: ROUTES.ADMIN_CATEGORIES, icon: HiOutlineCollection },
    { label: 'Payments', to: ROUTES.ADMIN_PAYMENTS, icon: HiOutlineCreditCard },
    { label: 'Certificates', to: ROUTES.ADMIN_CERTIFICATES, icon: HiOutlineBadgeCheck },
  ],
};

/**
 * Sidebar navigation for dashboard layouts, showing links relevant to the user's role.
 */
const DashboardSidebar = ({ role }) => {
  const items = NAV_ITEMS[role] || [];

  return (
    <aside className="w-64 flex-shrink-0 hidden lg:block border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-surface-dark min-h-[calc(100vh-4rem)]">
      <nav className="p-4 space-y-1 sticky top-16">
        {items.map(({ label, to, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-colors',
                isActive
                  ? 'bg-primary-50 text-primary dark:bg-primary-900/40 dark:text-primary-200'
                  : 'text-ink-muted hover:bg-gray-50 dark:hover:bg-gray-800'
              )
            }
          >
            <Icon className="h-5 w-5" />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default DashboardSidebar;
