import { Link, useNavigate } from 'react-router-dom';
import { useState, useRef, useEffect } from 'react';
import { HiChevronDown } from 'react-icons/hi';
import Avatar from '../ui/Avatar';
import { useAuth } from '../../hooks/useAuth';
import { ROUTES } from '../../constants/routes';
import toast from 'react-hot-toast';

/**
 * Dropdown menu triggered by clicking the user's avatar in the navbar.
 */
const UserMenu = ({ user, dashboardLink }) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const { logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = async () => {
    await logout();
    toast.success('Logged out successfully');
    navigate(ROUTES.HOME);
  };

  return (
    <div className="relative" ref={menuRef}>
      <button onClick={() => setIsOpen((prev) => !prev)} className="flex items-center gap-1.5">
        <Avatar src={user?.avatar?.url} name={user?.name} size="sm" />
        <HiChevronDown className="h-4 w-4 text-gray-400" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-52 card-surface py-2 z-50">
          <div className="px-4 py-2 border-b border-gray-100 dark:border-gray-800">
            <p className="text-sm font-bold truncate">{user?.name}</p>
            <p className="text-xs text-ink-muted truncate">{user?.email}</p>
          </div>
          <Link to={dashboardLink} className="block px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-800" onClick={() => setIsOpen(false)}>
            Dashboard
          </Link>
          <Link to={ROUTES.PROFILE} className="block px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-800" onClick={() => setIsOpen(false)}>
            Profile
          </Link>
          <Link to={ROUTES.SETTINGS} className="block px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-800" onClick={() => setIsOpen(false)}>
            Settings
          </Link>
          <button
            onClick={handleLogout}
            className="w-full text-left px-4 py-2 text-sm text-danger hover:bg-gray-50 dark:hover:bg-gray-800"
          >
            Log out
          </button>
        </div>
      )}
    </div>
  );
};

export default UserMenu;
