import { Link } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';

const Footer = () => {
  const year = new Date().getFullYear();

  const columns = [
    {
      title: 'Company',
      links: [
        { label: 'About Us', href: '#' },
        { label: 'Careers', href: '#' },
        { label: 'Blog', href: '#' },
      ],
    },
    {
      title: 'Learn',
      links: [
        { label: 'Browse Courses', href: ROUTES.COURSES },
        { label: 'Become an Instructor', href: ROUTES.REGISTER },
        { label: 'Certificates', href: '#' },
      ],
    },
    {
      title: 'Support',
      links: [
        { label: 'Help Center', href: '#' },
        { label: 'Contact Us', href: '#' },
        { label: 'Terms of Service', href: '#' },
        { label: 'Privacy Policy', href: '#' },
      ],
    },
  ];

  return (
    <footer className="bg-surface-dark text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="col-span-2 md:col-span-1">
          <span className="text-2xl font-black text-white">LMS Platform</span>
          <p className="mt-3 text-sm text-gray-400">
            Learn in-demand skills from expert instructors, anytime, anywhere.
          </p>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <h4 className="text-white font-bold mb-3 text-sm uppercase tracking-wide">{col.title}</h4>
            <ul className="space-y-2">
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-gray-800 py-6 text-center text-xs text-gray-500">
        &copy; {year} LMS Platform. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
