import { Outlet } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import DashboardSidebar from '../components/layout/DashboardSidebar';
import { useAuth } from '../hooks/useAuth';

/**
 * Layout wrapper for authenticated dashboard areas (student/instructor/admin).
 * Renders a role-aware sidebar alongside the routed page content.
 */
const DashboardLayout = () => {
  const { user } = useAuth();

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex flex-1">
        <DashboardSidebar role={user?.role} />
        <main className="flex-1 min-w-0 bg-surface dark:bg-surface-darker">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
