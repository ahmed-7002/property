import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, LogOut, Home } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsOpen(false);
  };

  const getLinkClass = (isActive: boolean) => {
    return `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      isActive ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'
    }`;
  };

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Home className="w-6 h-6 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">PropertyHub</span>
          </Link>

          <div className="hidden md:flex items-center space-x-1">
            <Link to="/" className={getLinkClass(false)}>
              Home
            </Link>
            <Link to="/properties" className={getLinkClass(false)}>
              Properties
            </Link>
            <Link to="/about" className={getLinkClass(false)}>
              About
            </Link>
            <Link to="/contact" className={getLinkClass(false)}>
              Contact
            </Link>

            {!isAuthenticated ? (
              <div className="ml-4 flex space-x-2">
                <Link to="/login" className="px-4 py-2 rounded-md text-sm font-medium text-blue-600 hover:bg-blue-50">
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="px-4 py-2 rounded-md text-sm font-medium bg-blue-600 text-white hover:bg-blue-700"
                >
                  Signup
                </Link>
              </div>
            ) : (
              <div className="ml-4 flex items-center space-x-3">
                <span className="text-sm text-gray-700">{user?.name}</span>
                <span className="px-2 py-1 text-xs font-semibold bg-blue-100 text-blue-800 rounded-full">
                  {user?.role}
                </span>
                {user?.role === 'manager' && (
                  <Link
                    to="/manager/dashboard"
                    className="px-3 py-2 rounded-md text-sm font-medium text-blue-600 hover:bg-blue-50"
                  >
                    Dashboard
                  </Link>
                )}
                {user?.role === 'employee' && (
                  <Link
                    to="/employee/dashboard"
                    className="px-3 py-2 rounded-md text-sm font-medium text-blue-600 hover:bg-blue-50"
                  >
                    Dashboard
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="p-2 rounded-md text-red-600 hover:bg-red-50"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-gray-700 hover:bg-gray-100"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-gray-50 border-t border-gray-200">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link to="/" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100">
              Home
            </Link>
            <Link to="/properties" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100">
              Properties
            </Link>
            <Link to="/about" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100">
              About
            </Link>
            <Link to="/contact" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100">
              Contact
            </Link>

            {!isAuthenticated ? (
              <div className="px-3 py-2 space-y-2">
                <Link
                  to="/login"
                  className="block w-full text-center px-4 py-2 rounded-md text-sm font-medium text-blue-600 hover:bg-blue-50"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="block w-full text-center px-4 py-2 rounded-md text-sm font-medium bg-blue-600 text-white hover:bg-blue-700"
                >
                  Signup
                </Link>
              </div>
            ) : (
              <div className="px-3 py-2 space-y-2">
                <div className="text-sm text-gray-700 font-medium">{user?.name}</div>
                <span className="inline-block px-2 py-1 text-xs font-semibold bg-blue-100 text-blue-800 rounded-full">
                  {user?.role}
                </span>
                {user?.role === 'manager' && (
                  <Link
                    to="/manager/dashboard"
                    className="block px-3 py-2 rounded-md text-base font-medium text-blue-600 hover:bg-blue-50"
                  >
                    Dashboard
                  </Link>
                )}
                {user?.role === 'employee' && (
                  <Link
                    to="/employee/dashboard"
                    className="block px-3 py-2 rounded-md text-base font-medium text-blue-600 hover:bg-blue-50"
                  >
                    Dashboard
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-3 py-2 rounded-md text-base font-medium text-red-600 hover:bg-red-50 flex items-center space-x-2"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};
