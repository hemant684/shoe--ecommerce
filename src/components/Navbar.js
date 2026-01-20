import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { getTotalItems } = useCart();
  const { user, isAuthenticated, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setIsUserMenuOpen(false);
    navigate('/');
  };

  return (
    <nav className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 shadow-lg sticky top-0 z-50 backdrop-blur-md bg-opacity-95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-white hover:text-yellow-300 transition-all duration-300 transform hover:scale-105 flex items-center space-x-2">
            <span className="text-3xl">👟</span>
            <span>ShoeStore</span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className="text-white hover:text-yellow-300 px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 relative group"
            >
              Home
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-yellow-300 transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link
              to="/products"
              className="text-white hover:text-yellow-300 px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 relative group"
            >
              Products
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-yellow-300 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </div>

          {/* Search */}
          <div className="hidden md:flex items-center ml-4">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const q = searchQuery.trim();
                if (q) {
                  navigate(`/products?search=${encodeURIComponent(q)}`);
                } else {
                  navigate('/products');
                }
                setSearchQuery('');
              }}
              className="relative"
            >
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                aria-label="Search products"
                className="w-64 px-3 py-2 rounded-full bg-white/10 text-white placeholder-white/80 focus:outline-none focus:ring-2 focus:ring-yellow-300 transition-all duration-200"
              />
              <button type="submit" className="absolute right-1 top-1 p-2 text-white rounded-full hover:bg-white/20 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z" />
                </svg>
              </button>
            </form>
          </div>

          {/* Right Side - Auth & Cart */}
          <div className="hidden md:flex items-center space-x-4">
            {isAuthenticated ? (
              /* User Menu when logged in */
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center space-x-2 text-white hover:text-yellow-300 transition-all duration-300 p-2 rounded-full hover:bg-white/20"
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">
                      {user?.name?.charAt(0).toUpperCase() || 'U'}
                    </span>
                  </div>
                  <span className="font-medium">{user?.name?.split(' ')[0] || 'User'}</span>
                  <svg className={`w-4 h-4 transition-transform duration-300 ${isUserMenuOpen ? 'transform rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                {/* Dropdown Menu */}
                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-2xl py-2 animate-fadeInUp origin-top-right transform transition-all duration-200">
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                      <p className="text-xs text-gray-500">{user?.email}</p>
                    </div>
                    <Link
                      to="/profile"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-600 transition-colors"
                      onClick={() => setIsUserMenuOpen(false)}
                    >
                      👤 My Profile
                    </Link>
                    <Link
                      to="/orders"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-600 transition-colors"
                      onClick={() => setIsUserMenuOpen(false)}
                    >
                      📦 My Orders
                    </Link>
                    <Link
                      to="/wishlist"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-600 transition-colors"
                      onClick={() => setIsUserMenuOpen(false)}
                    >
                      ❤️ Wishlist
                    </Link>
                    <div className="border-t border-gray-100 mt-2 pt-2">
                      <button
                        onClick={handleLogout}
                        className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                      >
                        🚪 Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              /* Login/Register links when logged out */
              <div className="flex items-center space-x-4">
                <Link
                  to="/login"
                  className="text-white hover:text-yellow-300 px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 hover:bg-white/10"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="bg-white text-purple-600 px-4 py-2 rounded-full text-sm font-bold hover:bg-yellow-300 hover:text-purple-700 transition-all duration-300 transform hover:scale-105"
                >
                  Sign Up
                </Link>
              </div>
            )}

            {/* Cart */}
            <Link
              to="/cart"
              className="relative p-2 rounded-full hover:bg-white/20 transition-all duration-300 transform hover:scale-110"
            >
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.1 5H19M7 13l-1.1 5M7 13h10m0 0v8a2 2 0 01-2 2H9a2 2 0 01-2-2v-8z"
                />
              </svg>
              {getTotalItems() > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-bounce font-bold shadow-lg">
                  {getTotalItems()}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:bg-white/20 p-2 rounded-md transition-all duration-300"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white/10 backdrop-blur-md rounded-lg mt-2 p-4 space-y-4 animate-fadeIn mx-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const q = searchQuery.trim();
              if (q) {
                navigate(`/products?search=${encodeURIComponent(q)}`);
              } else {
                navigate('/products');
              }
              setSearchQuery('');
              setIsMenuOpen(false);
            }}
            className="flex items-center"
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              aria-label="Search products"
              className="w-full px-3 py-2 rounded-md bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-yellow-300"
            />
            <button type="submit" className="ml-2 p-2 text-white rounded-md hover:bg-white/20 transition-colors">Search</button>
          </form>

          <Link
            to="/"
            className="block text-white hover:text-yellow-300 transition-colors py-2 px-3 rounded-md hover:bg-white/20"
            onClick={() => setIsMenuOpen(false)}
          >
            🏠 Home
          </Link>
          <Link
            to="/products"
            className="block text-white hover:text-yellow-300 transition-colors py-2 px-3 rounded-md hover:bg-white/20"
            onClick={() => setIsMenuOpen(false)}
          >
            🛍️ Products
          </Link>
          
          {isAuthenticated ? (
            <>
              <div className="flex items-center text-white py-2 px-3">
                <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mr-3">
                  <span className="text-white font-bold">
                    {user?.name?.charAt(0).toUpperCase() || 'U'}
                  </span>
                </div>
                <div>
                  <p className="font-medium">{user?.name}</p>
                  <p className="text-xs text-white/70">{user?.email}</p>
                </div>
              </div>
              <Link
                to="/profile"
                className="block text-white hover:text-yellow-300 transition-colors py-2 px-3 rounded-md hover:bg-white/20"
                onClick={() => setIsMenuOpen(false)}
              >
                👤 My Profile
              </Link>
              <Link
                to="/orders"
                className="block text-white hover:text-yellow-300 transition-colors py-2 px-3 rounded-md hover:bg-white/20"
                onClick={() => setIsMenuOpen(false)}
              >
                📦 My Orders
              </Link>
              <button
                onClick={handleLogout}
                className="block w-full text-left text-white hover:text-yellow-300 transition-colors py-2 px-3 rounded-md hover:bg-white/20"
              >
                🚪 Logout
              </button>
            </>
          ) : (
            <div className="space-y-2">
              <Link
                to="/login"
                className="block text-white hover:text-yellow-300 transition-colors py-2 px-3 rounded-md hover:bg-white/20 text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                🔐 Sign In
              </Link>
              <Link
                to="/register"
                className="block bg-white text-purple-600 hover:bg-yellow-300 hover:text-purple-700 transition-colors py-2 px-3 rounded-md text-center font-bold"
                onClick={() => setIsMenuOpen(false)}
              >
                📝 Sign Up
              </Link>
            </div>
          )}
          
          <Link
            to="/cart"
            className="flex items-center text-white hover:text-yellow-300 transition-colors py-2 px-3 rounded-md hover:bg-white/20"
            onClick={() => setIsMenuOpen(false)}
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.1 5H19M7 13l-1.1 5M7 13h10m0 0v8a2 2 0 01-2 2H9a2 2 0 01-2-2v-8z" />
            </svg>
            Cart ({getTotalItems()})
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
