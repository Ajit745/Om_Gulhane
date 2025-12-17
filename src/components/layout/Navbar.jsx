// src/components/layout/Navbar.jsx
import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Shield, Sun, Moon, Menu, X, LogOut, Home, User, Code, Award, Trophy, Briefcase, Mail, BarChart3, MessageSquare, TrendingUp } from 'lucide-react';
import { StorageService } from '../../services/storageService';
import { AuthService } from '../../services/authService';

function Navbar({ darkMode, setDarkMode, isAuthenticated, setIsAuthenticated }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const profile = StorageService.getProfile();

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const handleLogout = () => {
    AuthService.logout();
    setIsAuthenticated(false);
    navigate('/');
    setMobileMenuOpen(false);
  };

  // Public navigation links
  const publicLinks = [
    { name: 'Home', page: '/', icon: Home },
    { name: 'About', page: '/about', icon: User },
    { name: 'Skills', page: '/skills', icon: Code },
    { name: 'Certificates', page: '/certificates', icon: Award },
    { name: 'Achievements', page: '/achievements', icon: Trophy },
    { name: 'Projects', page: '/projects', icon: Briefcase },
    { name: 'Contact', page: '/contact', icon: Mail }
  ];

  // Admin navigation links
  const adminLinks = [
    { name: 'Dashboard', page: '/admin', icon: BarChart3 },
    { name: 'Profile', page: '/admin/profile', icon: User },
    { name: 'Skills', page: '/admin/skills', icon: Code },
    { name: 'Certificates', page: '/admin/certificates', icon: Award },
    { name: 'Achievements', page: '/admin/achievements', icon: Trophy },
    { name: 'Projects', page: '/admin/projects', icon: Briefcase },
    { name: 'Stats', page: '/admin/stats', icon: TrendingUp },
    { name: 'Messages', page: '/admin/messages', icon: MessageSquare }
  ];

  const links = isAuthenticated ? adminLinks : publicLinks;

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 ${
        darkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'
      } border-b backdrop-blur-sm bg-opacity-95 shadow-lg`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link 
              to={isAuthenticated ? '/admin' : '/'} 
              className="flex items-center space-x-3 hover:opacity-80 transition-opacity"
            >
              <Shield className={`w-7 h-7 sm:w-8 sm:h-8 ${
                darkMode ? 'text-cyan-400' : 'text-cyan-600'
              }`} />
              <span className={`text-lg sm:text-xl font-bold ${
                darkMode ? 'text-white' : 'text-gray-900'
              } hidden sm:block`}>
                {isAuthenticated ? 'Admin Panel' : profile.name}
              </span>
              <span className={`text-lg font-bold ${
                darkMode ? 'text-white' : 'text-gray-900'
              } sm:hidden`}>
                {isAuthenticated ? 'Admin' : 'OG'}
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {links.map(link => {
                const isActive = location.pathname === link.page;
                return (
                  <Link
                    key={link.page}
                    to={link.page}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-cyan-600 text-white shadow-lg'
                        : darkMode 
                          ? 'text-gray-300 hover:bg-gray-800' 
                          : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center space-x-2 sm:space-x-4">
              {/* Theme Toggle */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2 rounded-lg transition-colors ${
                  darkMode ? 'bg-gray-800 text-yellow-400 hover:bg-gray-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
                aria-label="Toggle dark mode"
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              {/* Logout Button (Admin Only) */}
              {isAuthenticated && (
                <button
                  onClick={handleLogout}
                  className="hidden sm:flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium shadow-lg"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              )}

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`lg:hidden p-2 rounded-lg ${
                  darkMode ? 'text-gray-300 hover:bg-gray-800' : 'text-gray-700 hover:bg-gray-100'
                }`}
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div 
            className="fixed inset-0 bg-black bg-opacity-50" 
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className={`fixed top-16 right-0 bottom-0 w-64 ${
            darkMode ? 'bg-gray-900' : 'bg-white'
          } shadow-xl overflow-y-auto`}>
            <div className="p-4 space-y-2">
              {links.map(link => {
                const Icon = link.icon;
                const isActive = location.pathname === link.page;
                return (
                  <Link
                    key={link.page}
                    to={link.page}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                      isActive
                        ? 'bg-cyan-600 text-white'
                        : darkMode 
                          ? 'text-gray-300 hover:bg-gray-800' 
                          : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{link.name}</span>
                  </Link>
                );
              })}
              
              {/* Mobile Logout Button */}
              {isAuthenticated && (
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center space-x-3 px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                  <span className="font-medium">Logout</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;