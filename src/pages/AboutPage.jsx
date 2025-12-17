// src/pages/AboutPage.jsx
import React from 'react';
import { Mail, MapPin, Phone, FileText, ExternalLink } from 'lucide-react';
import { StorageService } from '../services/storageService';

function AboutPage({ darkMode }) {
  const profile = StorageService.getProfile();
  const socialLinks = StorageService.getSocialLinks();

  return (
    <div className={`py-12 sm:py-16 lg:py-20 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Card */}
        <div className={`rounded-2xl overflow-hidden shadow-2xl ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
          {/* Header Banner */}
          <div className={`h-32 sm:h-40 ${
            darkMode ? 'bg-gradient-to-r from-cyan-600 to-blue-600' : 'bg-gradient-to-r from-cyan-500 to-blue-500'
          }`} />
          
          <div className="px-4 sm:px-8 pb-8 sm:pb-12">
            {/* Avatar & Name */}
            <div className="flex flex-col sm:flex-row items-center sm:items-end -mt-16 sm:-mt-20 mb-6 sm:mb-8">
              <img 
                src={profile.avatar} 
                alt={profile.name}
                className={`w-24 h-24 sm:w-32 sm:h-32 rounded-full border-4 ${
                  darkMode ? 'border-gray-800' : 'border-white'
                } mb-4 sm:mb-0 sm:mr-6 object-cover`}
              />
              <div className="text-center sm:text-left sm:mb-4">
                <h1 className={`text-2xl sm:text-3xl lg:text-4xl font-bold mb-2 ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {profile.name}
                </h1>
                <p className={`text-lg sm:text-xl ${
                  darkMode ? 'text-cyan-400' : 'text-cyan-600'
                } font-semibold`}>
                  {profile.title}
                </p>
              </div>
            </div>

            {/* About Me Section */}
            <div className="space-y-6 sm:space-y-8">
              <div>
                <h2 className={`text-xl sm:text-2xl font-bold mb-4 ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  About Me
                </h2>
                <p className={`text-base sm:text-lg leading-relaxed ${
                  darkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  {profile.bio}
                </p>
              </div>

              {/* Contact Information Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                {/* Email */}
                <div className={`p-4 sm:p-6 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  <div className="flex items-start space-x-3">
                    <Mail className={`w-6 h-6 mt-1 flex-shrink-0 ${
                      darkMode ? 'text-cyan-400' : 'text-cyan-600'
                    }`} />
                    <div className="flex-1 min-w-0">
                      <h3 className={`font-semibold mb-2 text-sm sm:text-base ${
                        darkMode ? 'text-white' : 'text-gray-900'
                      }`}>
                        Email
                      </h3>
                      <a 
                        href={`mailto:${profile.email}`} 
                        className={`text-sm sm:text-base break-all ${
                          darkMode ? 'text-gray-300 hover:text-cyan-400' : 'text-gray-600 hover:text-cyan-600'
                        } transition-colors`}
                      >
                        {profile.email}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Phone */}
                <div className={`p-4 sm:p-6 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  <div className="flex items-start space-x-3">
                    <Phone className={`w-6 h-6 mt-1 flex-shrink-0 ${
                      darkMode ? 'text-cyan-400' : 'text-cyan-600'
                    }`} />
                    <div className="flex-1">
                      <h3 className={`font-semibold mb-2 text-sm sm:text-base ${
                        darkMode ? 'text-white' : 'text-gray-900'
                      }`}>
                        Phone
                      </h3>
                      <a 
                        href={`tel:${profile.phone}`} 
                        className={`text-sm sm:text-base ${
                          darkMode ? 'text-gray-300 hover:text-cyan-400' : 'text-gray-600 hover:text-cyan-600'
                        } transition-colors`}
                      >
                        {profile.phone}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Location */}
                <div className={`p-4 sm:p-6 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  <div className="flex items-start space-x-3">
                    <MapPin className={`w-6 h-6 mt-1 flex-shrink-0 ${
                      darkMode ? 'text-cyan-400' : 'text-cyan-600'
                    }`} />
                    <div className="flex-1">
                      <h3 className={`font-semibold mb-2 text-sm sm:text-base ${
                        darkMode ? 'text-white' : 'text-gray-900'
                      }`}>
                        Location
                      </h3>
                      <p className={`text-sm sm:text-base ${
                        darkMode ? 'text-gray-300' : 'text-gray-600'
                      }`}>
                        {profile.location}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Experience Level */}
                <div className={`p-4 sm:p-6 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  <div className="flex items-start space-x-3">
                    <FileText className={`w-6 h-6 mt-1 flex-shrink-0 ${
                      darkMode ? 'text-cyan-400' : 'text-cyan-600'
                    }`} />
                    <div className="flex-1">
                      <h3 className={`font-semibold mb-2 text-sm sm:text-base ${
                        darkMode ? 'text-white' : 'text-gray-900'
                      }`}>
                        Experience
                      </h3>
                      <p className={`text-sm sm:text-base ${
                        darkMode ? 'text-gray-300' : 'text-gray-600'
                      }`}>
                        Beginner/Learning
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div>
                <h2 className={`text-xl sm:text-2xl font-bold mb-4 ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  Connect With Me
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                  {socialLinks.map(link => (
                    <a
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-3 sm:p-4 rounded-xl text-center transition-all transform hover:scale-105 ${
                        darkMode ? 'bg-gray-700 hover:bg-gray-600 text-gray-300' : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                      }`}
                    >
                      <ExternalLink className="w-6 h-6 mx-auto mb-2" />
                      <span className="text-xs sm:text-sm font-medium block">{link.platform}</span>
                    </a>
                  ))}
                </div>
              </div>

              {/* What I Do Section */}
              <div>
                <h2 className={`text-xl sm:text-2xl font-bold mb-4 ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  What I Do
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    {
                      title: '🔍 Bug Bounty Hunting',
                      description: 'Finding and responsibly disclosing vulnerabilities on platforms like HackerOne and Bugcrowd'
                    },
                    {
                      title: '🧩 Web Security Testing',
                      description: 'Discovering XSS, SQL Injection, IDOR, SSRF, and logic bypass vulnerabilities'
                    },
                    {
                      title: '⚙️ Recon & Automation',
                      description: 'Using custom scripts and tools for subdomain enumeration and vulnerability scanning'
                    },
                    {
                      title: '🧠 Continuous Learning',
                      description: 'Improving skills through TryHackMe, HackTheBox, CTF challenges, and security research'
                    }
                  ].map((item, index) => (
                    <div 
                      key={index}
                      className={`p-4 sm:p-6 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}
                    >
                      <h3 className={`text-base sm:text-lg font-bold mb-2 ${
                        darkMode ? 'text-white' : 'text-gray-900'
                      }`}>
                        {item.title}
                      </h3>
                      <p className={`text-sm sm:text-base ${
                        darkMode ? 'text-gray-300' : 'text-gray-600'
                      }`}>
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Resume Download */}
              {profile.resumeUrl && (
                <div className="text-center">
                  <a 
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 px-6 sm:px-8 py-3 sm:py-4 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors font-semibold text-base sm:text-lg shadow-lg hover:shadow-xl"
                  >
                    <FileText className="w-5 h-5" />
                    <span>Download Resume</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;   