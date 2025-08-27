import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import useAuthStore from '../store/authStore';

const Navbar = () => {
  const { currentUser, signOutUser, isAdmin } = useAuthStore();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  if (!currentUser) return null;

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white/10 backdrop-blur-lg border-b border-white/20 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-4">
            <div className="flex-shrink-0">
              <h1 className="text-xl font-bold text-white">MyApp</h1>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              <Link
                to="/dashboard"
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive('/dashboard')
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'text-gray-200 hover:text-white hover:bg-white/10'
                }`}
              >
                Dashboard
              </Link>
              <Link
                to="/welcome"
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive('/welcome')
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'text-gray-200 hover:text-white hover:bg-white/10'
                }`}
              >
                Welcome
              </Link>
              
              {/* Admin Links */}
              {isAdmin && (
                <>
                  <Link
                    to="/admin"
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive('/admin')
                        ? 'bg-gradient-to-br from-gray-900 via-blue-900 to-gray-800 text-white shadow-lg'
                        : 'text-blue-200 hover:text-blue-100 hover:bg-blue-500/20'
                    }`}
                  >
                    Admin Panel
                  </Link>
                  <Link
                    to="/users"
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive('/users')
                        ? 'bg-gradient-to-br from-gray-900 via-blue-900 to-gray-800 text-white shadow-lg'
                        : 'text-blue-200 hover:text-blue-100 hover:bg-blue-500/20'
                    }`}
                  >
                    Manage Users
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* User Menu */}
          <div className="flex items-center space-x-4">
            {/* Admin Badge */}
            {isAdmin && (
              <div className="hidden sm:flex items-center">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-500/20 text-blue-300 border border-blue-500/30">
                  <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                  </svg>
                  Admin
                </span>
              </div>
            )}

            {/* User Info */}
            <div className="hidden sm:flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-blue-700 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-semibold">
                  {currentUser.email?.charAt(0).toUpperCase() || 'U'}
                </span>
              </div>
              <div className="text-sm">
                <p className="text-white font-medium truncate max-w-32">
                  {currentUser.displayName || currentUser.email?.split('@')[0] || 'User'}
                </p>
                <p className="text-gray-300 text-xs truncate max-w-32">
                  {currentUser.email}
                </p>
              </div>
            </div>

            {/* Logout Button */}
            <button
              onClick={signOutUser}
              className="bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 text-red-300 hover:text-red-200 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-red-500/50"
            >
              Logout
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg text-gray-200 hover:text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-white/20 py-4">
            <div className="flex flex-col space-y-2">
              <Link
                to="/dashboard"
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive('/dashboard')
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-200 hover:text-white hover:bg-white/10'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Dashboard
              </Link>
              <Link
                to="/welcome"
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive('/welcome')
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-200 hover:text-white hover:bg-white/10'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Welcome
              </Link>
              
              {/* Admin Links - Mobile */}
              {isAdmin && (
                <>
                  <Link
                    to="/admin"
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive('/admin')
                        ? 'bg-gradient-to-br from-gray-900 via-blue-900 to-gray-800 text-white'
                        : 'text-blue-200 hover:text-blue-100 hover:bg-blue-500/20'
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Admin Panel
                  </Link>
                  <Link
                    to="/users"
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive('/users')
                        ? 'bg-gradient-to-br from-gray-900 via-blue-900 to-gray-800 text-white'
                        : 'text-blue-200 hover:text-blue-100 hover:bg-blue-500/20'
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Manage Users
                  </Link>
                </>
              )}
            </div>
            
            {/* Mobile User Info */}
            <div className="mt-4 pt-4 border-t border-white/20">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-blue-900 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-semibold">
                    {currentUser.email?.charAt(0).toUpperCase() || 'U'}
                  </span>
                </div>
                <div className="text-sm">
                  <p className="text-white font-medium">
                    {currentUser.displayName || currentUser.email?.split('@')[0] || 'User'}
                  </p>
                  <p className="text-gray-300 text-xs">
                    {currentUser.email}
                  </p>
                  {isAdmin && (
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-500/20 text-blue-300 border border-blue-500/30 mt-1">
                      Admin
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar; 