// src/components/layout/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Github, Linkedin, Mail, ExternalLink } from 'lucide-react';
import { StorageService } from '../../services/storageService';

function Footer({ darkMode }) {
  const profile = StorageService.getProfile();
  const socialLinks = StorageService.getSocialLinks();
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'About', path: '/about' },
    { name: 'Skills', path: '/skills' },
    { name: 'Certificates', path: '/certificates' },
    { name: 'Achievements', path: '/achievements' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '/contact' }
  ];

  const getIconComponent = (iconName) => {
    const icons = {
      'Github': Github,
      'Linkedin': Linkedin,
      'Shield': Shield,
      'Mail': Mail
    };
    return icons[iconName] || ExternalLink;
  };

  return (
    <footer className={`py-8 sm:py-12 ${
      darkMode ? 'bg-gray-800 border-t border-gray-700' : 'bg-white border-t border-gray-200'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About Section */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <Shield className={`w-8 h-8 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
              <span className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {profile.name}
              </span>
            </div>
            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-4`}>
              Ethical Hacker & Bug Bounty Hunter specializing in web application security, 
              penetration testing, and vulnerability research.
            </p>
            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              📍 {profile.location}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className={`text-lg font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className={`text-sm ${
                      darkMode 
                        ? 'text-gray-400 hover:text-cyan-400' 
                        : 'text-gray-600 hover:text-cyan-600'
                    } transition-colors`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className={`text-lg font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Connect With Me
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {socialLinks.map((link) => {
                const Icon = getIconComponent(link.icon);
                return (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex flex-col items-center p-3 rounded-lg transition-all ${
                      darkMode 
                        ? 'bg-gray-700 hover:bg-gray-600 text-gray-300' 
                        : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                    }`}
                    title={link.platform}
                  >
                    <Icon className="w-5 h-5 mb-1" />
                    <span className="text-xs font-medium">{link.platform}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={`pt-8 border-t ${
          darkMode ? 'border-gray-700' : 'border-gray-200'
        }`}>
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} text-center sm:text-left`}>
              © {currentYear} {profile.name}. All rights reserved.
            </p>
            <div className="flex items-center space-x-4">
              <a
                href={`mailto:${profile.email}`}
                className={`text-sm ${
                  darkMode 
                    ? 'text-gray-400 hover:text-cyan-400' 
                    : 'text-gray-600 hover:text-cyan-600'
                } transition-colors`}
              >
                {profile.email}
              </a>
              <span className={`text-sm ${darkMode ? 'text-gray-600' : 'text-gray-400'}`}>
                |
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;