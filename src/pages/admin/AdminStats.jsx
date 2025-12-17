// src/pages/admin/AdminStats.jsx
import React, { useState } from 'react';
import { CheckCircle, TrendingUp } from 'lucide-react';
import { StorageService } from '../../services/storageService';

function AdminStats({ darkMode }) {
  const [stats, setStats] = useState(StorageService.getStats());
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    StorageService.saveStats(stats);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStats({
      ...stats,
      [name]: name === 'totalBounty' ? parseFloat(value) || 0 : parseInt(value) || 0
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
            Bug Bounty Statistics
          </h1>
          <p className={`mt-2 text-sm sm:text-base ${
            darkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Update your bug bounty achievements shown on the homepage
          </p>
        </div>

        {/* Success Message */}
        {saved && (
          <div className="mb-6 p-4 bg-green-600 bg-opacity-20 border border-green-600 rounded-lg flex items-center space-x-3">
            <CheckCircle className="w-5 h-5 text-green-400" />
            <span className="text-green-400 font-semibold">Statistics updated successfully!</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSave}>
          <div className={`p-6 sm:p-8 rounded-xl ${
            darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
          } shadow-xl`}>
            <div className="space-y-6">
              {/* Total Reports */}
              <div>
                <label className={`flex items-center space-x-2 text-sm font-medium mb-2 ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  <TrendingUp className="w-4 h-4" />
                  <span>Total Reports Submitted</span>
                </label>
                <input
                  type="number"
                  name="totalReports"
                  required
                  min="0"
                  value={stats.totalReports}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-lg ${
                    darkMode ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'
                  } border focus:ring-2 focus:ring-cyan-500 outline-none transition-colors text-lg font-semibold`}
                />
              </div>

              {/* Valid Reports */}
              <div>
                <label className={`flex items-center space-x-2 text-sm font-medium mb-2 ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  <CheckCircle className="w-4 h-4" />
                  <span>Valid Findings</span>
                </label>
                <input
                  type="number"
                  name="validReports"
                  required
                  min="0"
                  value={stats.validReports}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-lg ${
                    darkMode ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'
                  } border focus:ring-2 focus:ring-cyan-500 outline-none transition-colors text-lg font-semibold`}
                />
              </div>

              {/* Total Bounty */}
              <div>
                <label className={`flex items-center space-x-2 text-sm font-medium mb-2 ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  <span className="text-xl">💰</span>
                  <span>Total Bounty Earned ($)</span>
                </label>
                <input
                  type="number"
                  name="totalBounty"
                  required
                  min="0"
                  step="0.01"
                  value={stats.totalBounty}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-lg ${
                    darkMode ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'
                  } border focus:ring-2 focus:ring-cyan-500 outline-none transition-colors text-lg font-semibold`}
                />
              </div>

              {/* Platforms */}
              <div>
                <label className={`flex items-center space-x-2 text-sm font-medium mb-2 ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  <span className="text-xl">🎯</span>
                  <span>Active Platforms</span>
                </label>
                <input
                  type="number"
                  name="platforms"
                  required
                  min="0"
                  value={stats.platforms}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-lg ${
                    darkMode ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'
                  } border focus:ring-2 focus:ring-cyan-500 outline-none transition-colors text-lg font-semibold`}
                />
              </div>

              {/* Preview */}
              <div className={`p-6 rounded-lg ${
                darkMode ? 'bg-gray-700' : 'bg-gray-50'
              }`}>
                <h3 className={`text-sm font-semibold mb-4 ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Preview (as shown on homepage):
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className={`p-4 rounded-lg text-center ${
                    darkMode ? 'bg-gray-800' : 'bg-white'
                  }`}>
                    <div className="text-2xl font-bold text-purple-400 mb-1">
                      {stats.totalReports}
                    </div>
                    <div className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      Total Reports
                    </div>
                  </div>
                  <div className={`p-4 rounded-lg text-center ${
                    darkMode ? 'bg-gray-800' : 'bg-white'
                  }`}>
                    <div className="text-2xl font-bold text-green-400 mb-1">
                      {stats.validReports}
                    </div>
                    <div className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      Valid Findings
                    </div>
                  </div>
                  <div className={`p-4 rounded-lg text-center ${
                    darkMode ? 'bg-gray-800' : 'bg-white'
                  }`}>
                    <div className="text-2xl font-bold text-yellow-400 mb-1">
                      ${stats.totalBounty}
                    </div>
                    <div className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      Total Bounty
                    </div>
                  </div>
                  <div className={`p-4 rounded-lg text-center ${
                    darkMode ? 'bg-gray-800' : 'bg-white'
                  }`}>
                    <div className="text-2xl font-bold text-cyan-400 mb-1">
                      {stats.platforms}
                    </div>
                    <div className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      Platforms
                    </div>
                  </div>
                </div>
              </div>

              {/* Save Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors font-semibold flex items-center justify-center space-x-2"
                >
                  <CheckCircle className="w-5 h-5" />
                  <span>Save Statistics</span>
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AdminStats;