import { Link, useLocation } from 'react-router-dom';
import { Home, BarChart3, AlertTriangle } from 'lucide-react';

const NavBar = () => {
  const location = useLocation();

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="text-xl font-bold flex items-center">
            <Home className="mr-2" size={24} />
            Mental Health Companion
          </Link>
          <div className="flex space-x-4">
            <Link
              to="/"
              className={`flex items-center px-3 py-2 rounded-md text-sm font-medium ${
                location.pathname === '/' ? 'bg-blue-700' : 'hover:bg-blue-700'
              }`}
            >
              <Home className="mr-1" size={16} />
              Home
            </Link>
            <Link
              to="/dashboard"
              className={`flex items-center px-3 py-2 rounded-md text-sm font-medium ${
                location.pathname === '/dashboard' ? 'bg-blue-700' : 'hover:bg-blue-700'
              }`}
            >
              <BarChart3 className="mr-1" size={16} />
              Dashboard
            </Link>
            <Link
              to="/emergency"
              className={`flex items-center px-3 py-2 rounded-md text-sm font-medium bg-red-600 hover:bg-red-700 ${
                location.pathname === '/emergency' ? 'bg-red-700' : ''
              }`}
            >
              <AlertTriangle className="mr-1" size={16} />
              Emergency
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
