// src/pages/admin/AdminProfile.jsx
import React, { useState } from 'react';
import { CheckCircle, User, Mail, Phone, MapPin, FileText, Image } from 'lucide-react';
import { StorageService } from '../../services/storageService';

function AdminProfile({ darkMode }) {
  const [profile, setProfile] = useState(StorageService.getProfile());
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    StorageService.saveProfile(profile);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className={`min-h-screen py-8 px-4 sm:px-6 lg:px-8 ${
      darkMode ? 'bg-gray-900' : 'bg-gray-50'
    }`}>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className={`text-2xl sm:text-3xl font-bold ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Edit Profile
          </h1>
          <p className={`mt-2 text-sm sm:text-base ${
            darkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Update your personal information
          </p>
        </div>

        {/* Success Message */}
        {saved && (
          <div className="mb-6 p-4 bg-green-600 bg-opacity-20 border border-green-600 rounded-lg flex items-center space-x-3">
            <CheckCircle className="w-5 h-5 text-green-400" />
            <span className="text-green-400 font-semibold">Profile updated successfully!</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSave}>
          <div className={`p-6 sm:p-8 rounded-xl ${
            darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
          } shadow-xl`}>
            <div className="space-y-6">
              {/* Name & Title */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className={`flex items-center space-x-2 text-sm font-medium mb-2 ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    <User className="w-4 h-4" />
                    <span>Name *</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={profile.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 rounded-lg ${
                      darkMode ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'
                    } border focus:ring-2 focus:ring-cyan-500 outline-none transition-colors`}
                  />
                </div>

                <div>
                  <label className={`flex items-center space-x-2 text-sm font-medium mb-2 ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    <FileText className="w-4 h-4" />
                    <span>Title *</span>
                  </label>
                  <input
                    type="text"
                    name="title"
                    required
                    value={profile.title}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 rounded-lg ${
                      darkMode ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'
                    } border focus:ring-2 focus:ring-cyan-500 outline-none transition-colors`}
                  />
                </div>
              </div>

              {/* Email & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className={`flex items-center space-x-2 text-sm font-medium mb-2 ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    <Mail className="w-4 h-4" />
                    <span>Email *</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={profile.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 rounded-lg ${
                      darkMode ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'
                    } border focus:ring-2 focus:ring-cyan-500 outline-none transition-colors`}
                  />
                </div>

                <div>
                  <label className={`flex items-center space-x-2 text-sm font-medium mb-2 ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    <Phone className="w-4 h-4" />
                    <span>Phone</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={profile.phone}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 rounded-lg ${
                      darkMode ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'
                    } border focus:ring-2 focus:ring-cyan-500 outline-none transition-colors`}
                  />
                </div>
              </div>

              {/* Location */}
              <div>
                <label className={`flex items-center space-x-2 text-sm font-medium mb-2 ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  <MapPin className="w-4 h-4" />
                  <span>Location</span>
                </label>
                <input
                  type="text"
                  name="location"
                  value={profile.location}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 rounded-lg ${
                    darkMode ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'
                  } border focus:ring-2 focus:ring-cyan-500 outline-none transition-colors`}
                  placeholder="City, State, Country"
                />
              </div>

              {/* Bio */}
              <div>
                <label className={`flex items-center space-x-2 text-sm font-medium mb-2 ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  <FileText className="w-4 h-4" />
                  <span>Bio *</span>
                </label>
                <textarea
                  name="bio"
                  required
                  rows={6}
                  value={profile.bio}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 rounded-lg ${
                    darkMode ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'
                  } border focus:ring-2 focus:ring-cyan-500 outline-none resize-none transition-colors`}
                  placeholder="Tell us about yourself..."
                />
              </div>

              {/* Avatar URL */}
              <div>
                <label className={`flex items-center space-x-2 text-sm font-medium mb-2 ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  <Image className="w-4 h-4" />
                  <span>Avatar URL</span>
                </label>
                <input
                  type="url"
                  name="avatar"
                  value={profile.avatar}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 rounded-lg ${
                    darkMode ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'
                  } border focus:ring-2 focus:ring-cyan-500 outline-none transition-colors`}
                  placeholder="https://example.com/avatar.jpg"
                />
                {profile.avatar && (
                  <div className="mt-3">
                    <img 
                      src={profile.avatar} 
                      alt="Avatar preview" 
                      className="w-20 h-20 rounded-full object-cover border-2 border-cyan-500"
                    />
                  </div>
                )}
              </div>

              {/* Resume URL */}
              <div>
                <label className={`flex items-center space-x-2 text-sm font-medium mb-2 ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  <FileText className="w-4 h-4" />
                  <span>Resume URL</span>
                </label>
                <input
                  type="url"
                  name="resumeUrl"
                  value={profile.resumeUrl}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 rounded-lg ${
                    darkMode ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'
                  } border focus:ring-2 focus:ring-cyan-500 outline-none transition-colors`}
                  placeholder="https://example.com/resume.pdf"
                />
              </div>

              {/* Save Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors font-semibold flex items-center justify-center space-x-2"
                >
                  <CheckCircle className="w-5 h-5" />
                  <span>Save Changes</span>
                </button>
              </div>
            </div>
          </div>
        </form>

        {/* Info Note */}
        <div className={`mt-6 p-4 rounded-lg ${
          darkMode ? 'bg-blue-900 bg-opacity-20 border border-blue-600' : 'bg-blue-50 border border-blue-200'
        }`}>
          <p className={`text-sm ${
            darkMode ? 'text-blue-300' : 'text-blue-700'
          }`}>
            <strong>Note:</strong> For production, consider using file upload for avatar and resume instead of URLs.
            You can integrate services like Supabase Storage or Cloudinary.
          </p>
        </div>
      </div>
    </div>
  );
}

export default AdminProfile;