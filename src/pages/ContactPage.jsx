// src/pages/ContactPage.jsx
import React, { useState } from 'react';
import { Mail, MapPin, Phone, Send, CheckCircle, ExternalLink } from 'lucide-react';
import { StorageService } from '../services/storageService';

function ContactPage({ darkMode }) {
  const profile = StorageService.getProfile();
  const socialLinks = StorageService.getSocialLinks();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Save message to storage
    setTimeout(() => {
      StorageService.saveMessage(formData);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setLoading(false);
      
      // Hide success message after 5 seconds
      setTimeout(() => setSubmitted(false), 5000);
    }, 1000);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className={`py-12 sm:py-16 lg:py-20 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <h1 className={`text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Get In Touch
          </h1>
          <p className={`text-base sm:text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'} px-4`}>
            Have a security project or want to collaborate? Let's talk!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {/* Contact Form */}
          <div className={`p-6 sm:p-8 rounded-2xl ${
            darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
          } shadow-xl`}>
            <h2 className={`text-xl sm:text-2xl font-bold mb-6 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Send a Message
            </h2>
            
            {/* Success Message */}
            {submitted && (
              <div className="mb-6 p-4 bg-green-600 bg-opacity-20 border border-green-600 rounded-lg flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-green-400 font-semibold">Message sent successfully!</p>
                  <p className="text-green-400 text-sm mt-1">I'll get back to you as soon as possible.</p>
                </div>
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              {/* Name */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Name *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-lg ${
                    darkMode 
                      ? 'bg-gray-700 text-white border-gray-600 focus:border-cyan-500' 
                      : 'bg-gray-50 text-gray-900 border-gray-300 focus:border-cyan-500'
                  } border focus:ring-2 focus:ring-cyan-500 focus:ring-opacity-50 outline-none transition-colors text-base`}
                  placeholder="Your name"
                />
              </div>
              
              {/* Email */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-lg ${
                    darkMode 
                      ? 'bg-gray-700 text-white border-gray-600 focus:border-cyan-500' 
                      : 'bg-gray-50 text-gray-900 border-gray-300 focus:border-cyan-500'
                  } border focus:ring-2 focus:ring-cyan-500 focus:ring-opacity-50 outline-none transition-colors text-base`}
                  placeholder="your@email.com"
                />
              </div>
              
              {/* Subject */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Subject *
                </label>
                <input
                  type="text"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-lg ${
                    darkMode 
                      ? 'bg-gray-700 text-white border-gray-600 focus:border-cyan-500' 
                      : 'bg-gray-50 text-gray-900 border-gray-300 focus:border-cyan-500'
                  } border focus:ring-2 focus:ring-cyan-500 focus:ring-opacity-50 outline-none transition-colors text-base`}
                  placeholder="How can I help?"
                />
              </div>
              
              {/* Message */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Message *
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-lg ${
                    darkMode 
                      ? 'bg-gray-700 text-white border-gray-600 focus:border-cyan-500' 
                      : 'bg-gray-50 text-gray-900 border-gray-300 focus:border-cyan-500'
                  } border focus:ring-2 focus:ring-cyan-500 focus:ring-opacity-50 outline-none resize-none transition-colors text-base`}
                  placeholder="Your message..."
                />
              </div>
              
              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 sm:py-4 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors font-semibold text-base sm:text-lg flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            {/* Contact Info Card */}
            <div className={`p-6 sm:p-8 rounded-2xl ${
              darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
            } shadow-xl`}>
              <h2 className={`text-xl sm:text-2xl font-bold mb-6 ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                Contact Information
              </h2>
              
              <div className="space-y-6">
                {/* Email */}
                <div className="flex items-start space-x-4">
                  <Mail className={`w-6 h-6 mt-1 flex-shrink-0 ${
                    darkMode ? 'text-cyan-400' : 'text-cyan-600'
                  }`} />
                  <div className="flex-1 min-w-0">
                    <h3 className={`font-semibold mb-1 ${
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
                
                {/* Phone */}
                <div className="flex items-start space-x-4">
                  <Phone className={`w-6 h-6 mt-1 flex-shrink-0 ${
                    darkMode ? 'text-cyan-400' : 'text-cyan-600'
                  }`} />
                  <div>
                    <h3 className={`font-semibold mb-1 ${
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
                
                {/* Location */}
                <div className="flex items-start space-x-4">
                  <MapPin className={`w-6 h-6 mt-1 flex-shrink-0 ${
                    darkMode ? 'text-cyan-400' : 'text-cyan-600'
                  }`} />
                  <div>
                    <h3 className={`font-semibold mb-1 ${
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
            </div>

            {/* Social Links Card */}
            <div className={`p-6 sm:p-8 rounded-2xl ${
              darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
            } shadow-xl`}>
              <h2 className={`text-xl sm:text-2xl font-bold mb-6 ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                Connect With Me
              </h2>
              
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {socialLinks.map(link => (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-4 rounded-xl text-center transition-all transform hover:scale-105 ${
                      darkMode 
                        ? 'bg-gray-700 hover:bg-gray-600 text-gray-300' 
                        : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                    }`}
                  >
                    <ExternalLink className="w-6 h-6 mx-auto mb-2" />
                    <span className="text-xs sm:text-sm font-medium block">{link.platform}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Availability Card */}
            <div className={`p-6 rounded-xl ${
              darkMode ? 'bg-green-900 bg-opacity-20 border border-green-600' : 'bg-green-50 border border-green-200'
            }`}>
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className={`font-semibold mb-1 ${
                    darkMode ? 'text-green-400' : 'text-green-700'
                  }`}>
                    Available for Projects
                  </h3>
                  <p className={`text-sm ${
                    darkMode ? 'text-green-300' : 'text-green-600'
                  }`}>
                    Open to bug bounty collaborations, security audits, and penetration testing projects.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactPage;