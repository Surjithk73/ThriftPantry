import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, User, LogOut, LayoutDashboard, ShoppingBag, Home, Store, ChevronDown, Package } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import Button from './Button';

const Header: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [settingsDropdownOpen, setSettingsDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setMobileMenuOpen(false);
    setSettingsDropdownOpen(false);
  };

  // Hide header on login/register pages, seed page, and business dashboard
  const hideHeaderPaths = ['/login', '/register', '/', '/seed-data'];
  if (hideHeaderPaths.includes(location.pathname) || 
      (isAuthenticated && user?.role === 'business' && location.pathname === '/dashboard')) {
    return null;
  }

  // Business users see a simplified header with only dashboard link
  const isBusinessUser = isAuthenticated && user?.role === 'business';

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="container-custom">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to={isBusinessUser ? "/dashboard" : "/home"} className="flex items-center space-x-2">
            <ShoppingBag className="h-8 w-8 text-primary-600" />
            <span className="text-xl font-bold text-gray-900">
              Thrift<span className="text-primary-600">Pantry</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {isBusinessUser ? (
              // Business Navigation - Only Dashboard
              <>
                <Link
                  to="/dashboard"
                  className={`flex items-center space-x-1 transition-colors font-medium ${
                    location.pathname === '/dashboard'
                      ? 'text-primary-600 border-b-2 border-primary-600 pb-1'
                      : 'text-gray-700 hover:text-primary-600'
                  }`}
                >
                  <LayoutDashboard className="h-4 w-4" />
                  <span>Dashboard</span>
                </Link>
              </>
            ) : (
              // Customer Navigation - Home & Stores
              <>
                <Link
                  to="/home"
                  className={`flex items-center space-x-1 transition-colors font-medium ${
                    location.pathname === '/home'
                      ? 'text-primary-600 border-b-2 border-primary-600 pb-1'
                      : 'text-gray-700 hover:text-primary-600'
                  }`}
                >
                  <Home className="h-4 w-4" />
                  <span>Home</span>
                </Link>
                
                <Link
                  to="/stores"
                  className={`flex items-center space-x-1 transition-colors font-medium ${
                    location.pathname === '/stores' || location.pathname.startsWith('/store/')
                      ? 'text-primary-600 border-b-2 border-primary-600 pb-1'
                      : 'text-gray-700 hover:text-primary-600'
                  }`}
                >
                  <Store className="h-4 w-4" />
                  <span>Stores</span>
                </Link>

                {isAuthenticated && (
                  <>
                    <Link
                      to="/reservations"
                      className={`flex items-center space-x-1 transition-colors font-medium ${
                        location.pathname === '/reservations'
                          ? 'text-primary-600 border-b-2 border-primary-600 pb-1'
                          : 'text-gray-700 hover:text-primary-600'
                      }`}
                    >
                      <Package className="h-4 w-4" />
                      <span>Reservations</span>
                    </Link>
                  </>
                )}
              </>
            )}

            {isAuthenticated ? (
              <>
                <div className="relative">
                  <button
                    onClick={() => setSettingsDropdownOpen(!settingsDropdownOpen)}
                    className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                      <User className="h-5 w-5 text-primary-600" />
                    </div>
                    <span className="text-sm font-medium text-gray-700">
                      {user?.name || user?.email}
                    </span>
                    <ChevronDown className="h-4 w-4 text-gray-500" />
                  </button>

                  {settingsDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-[60]">
                      <div className="px-4 py-2 border-b border-gray-200">
                        <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                        <p className="text-xs text-gray-500">{user?.email}</p>
                      </div>
                      {user?.role === 'business' ? (
                        <Link
                          to="/dashboard"
                          className="flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                          onClick={() => setSettingsDropdownOpen(false)}
                        >
                          <LayoutDashboard className="h-4 w-4" />
                          <span>Dashboard</span>
                        </Link>
                      ) : (
                        <>
                          <Link
                            to="/profile"
                            className="flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                            onClick={() => setSettingsDropdownOpen(false)}
                          >
                            <User className="h-4 w-4" />
                            <span>Profile</span>
                          </Link>
                          <Link
                            to="/reservations"
                            className="flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                            onClick={() => setSettingsDropdownOpen(false)}
                          >
                            <Package className="h-4 w-4" />
                            <span>My Reservations</span>
                          </Link>
                        </>
                      )}
                      <button
                        className="flex items-center space-x-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 w-full text-left"
                        onClick={handleLogout}
                      >
                        <LogOut className="h-4 w-4" />
                        <span>Logout</span>
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-3">
                <Button variant="ghost" size="sm" onClick={() => navigate('/login')}>
                  Login
                </Button>
                <Button variant="primary" size="sm" onClick={() => navigate('/register')}>
                  Sign Up
                </Button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-3">
              {isBusinessUser ? (
                // Business Mobile Menu - Only Dashboard
                <Link
                  to="/dashboard"
                  className="flex items-center space-x-2 px-4 py-2 hover:bg-gray-50 rounded-lg"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <LayoutDashboard className="h-5 w-5" />
                  <span>Dashboard</span>
                </Link>
              ) : (
                // Customer Mobile Menu
                <>
                  <Link
                    to="/home"
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${
                      location.pathname === '/home'
                        ? 'bg-primary-50 text-primary-600 font-medium'
                        : 'hover:bg-gray-50'
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Home className="h-5 w-5" />
                    <span>Home</span>
                  </Link>
                  
                  <Link
                    to="/stores"
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${
                      location.pathname === '/stores' || location.pathname.startsWith('/store/')
                        ? 'bg-primary-50 text-primary-600 font-medium'
                        : 'hover:bg-gray-50'
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Store className="h-5 w-5" />
                    <span>Stores</span>
                  </Link>

                  {isAuthenticated && (
                    <>
                      <Link
                        to="/reservations"
                        className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${
                          location.pathname === '/reservations'
                            ? 'bg-primary-50 text-primary-600 font-medium'
                            : 'hover:bg-gray-50'
                        }`}
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <Package className="h-5 w-5" />
                        <span>Reservations</span>
                      </Link>
                    </>
                  )}
                </>
              )}

              {isAuthenticated ? (
                <>
                  <div className="px-4 py-2">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                        <User className="h-5 w-5 text-primary-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                        <p className="text-xs text-gray-500">{user?.email}</p>
                      </div>
                    </div>
                    <div className="space-y-1">
                      {isBusinessUser ? (
                        // Business user mobile actions
                        <>
                          <Link
                            to="/dashboard"
                            className="flex items-center space-x-2 px-3 py-2 hover:bg-gray-50 rounded-lg w-full"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            <LayoutDashboard className="h-4 w-4" />
                            <span className="text-sm">Dashboard</span>
                          </Link>
                          <button
                            className="flex items-center space-x-2 px-3 py-2 hover:bg-red-50 rounded-lg w-full text-red-600"
                            onClick={handleLogout}
                          >
                            <LogOut className="h-4 w-4" />
                            <span className="text-sm">Logout</span>
                          </button>
                        </>
                      ) : (
                        // Customer user mobile actions
                        <>
                          <Link
                            to="/profile"
                            className="flex items-center space-x-2 px-3 py-2 hover:bg-gray-50 rounded-lg w-full"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            <User className="h-4 w-4" />
                            <span className="text-sm">Profile</span>
                          </Link>
                          <Link
                            to="/reservations"
                            className="flex items-center space-x-2 px-3 py-2 hover:bg-gray-50 rounded-lg w-full"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            <Package className="h-4 w-4" />
                            <span className="text-sm">My Reservations</span>
                          </Link>
                          <button
                            className="flex items-center space-x-2 px-3 py-2 hover:bg-red-50 rounded-lg w-full text-red-600"
                            onClick={handleLogout}
                          >
                            <LogOut className="h-4 w-4" />
                            <span className="text-sm">Logout</span>
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <Button
                    variant="outline"
                    fullWidth
                    onClick={() => {
                      navigate('/login');
                      setMobileMenuOpen(false);
                    }}
                  >
                    Login
                  </Button>
                  <Button
                    variant="primary"
                    fullWidth
                    onClick={() => {
                      navigate('/register');
                      setMobileMenuOpen(false);
                    }}
                  >
                    Sign Up
                  </Button>
                </>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;

