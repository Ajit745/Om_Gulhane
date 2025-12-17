// src/pages/AchievementsPage.jsx
import React from 'react';
import { Trophy, Star, Calendar, Award } from 'lucide-react';
import { StorageService } from '../services/storageService';

function AchievementsPage({ darkMode }) {
  const achievements = StorageService.getAchievements();
  
  // Sort achievements by date (newest first)
  const sortedAchievements = [...achievements].sort((a, b) => 
    new Date(b.date) - new Date(a.date)
  );

  return (
    <div className={`py-12 sm:py-16 lg:py-20 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <h1 className={`text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Achievements & Recognition
          </h1>
          <p className={`text-base sm:text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'} px-4`}>
            Notable accomplishments in bug bounty hunting and cybersecurity
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className={`hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 ${
            darkMode ? 'bg-gray-700' : 'bg-gray-300'
          }`} />

          {/* Achievements */}
          <div className="space-y-8 sm:space-y-12">
            {sortedAchievements.map((achievement, index) => {
              const isEven = index % 2 === 0;
              
              return (
                <div 
                  key={achievement.id}
                  className={`relative flex flex-col md:flex-row gap-4 md:gap-8 ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Content Card */}
                  <div className={`flex-1 ${isEven ? 'md:text-right' : ''}`}>
                    <div className={`p-4 sm:p-6 rounded-xl ${
                      darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
                    } hover:shadow-xl transition-all transform hover:-translate-y-1`}>
                      {/* Trophy Icon */}
                      <div className={`flex items-start ${isEven ? 'md:flex-row-reverse' : ''} gap-4 mb-4`}>
                        <Trophy className={`w-12 h-12 flex-shrink-0 ${
                          darkMode ? 'text-yellow-400' : 'text-yellow-600'
                        }`} />
                        
                        <div className={`flex-1 ${isEven ? 'md:text-right' : ''}`}>
                          <h3 className={`text-lg sm:text-xl lg:text-2xl font-bold mb-2 ${
                            darkMode ? 'text-white' : 'text-gray-900'
                          }`}>
                            {achievement.title}
                          </h3>
                          
                          <p className={`text-sm sm:text-base mb-3 ${
                            darkMode ? 'text-gray-300' : 'text-gray-600'
                          }`}>
                            {achievement.description}
                          </p>
                        </div>
                      </div>
                      
                      {/* Platform & Date */}
                      <div className={`flex flex-wrap items-center gap-3 ${isEven ? 'md:justify-end' : ''}`}>
                        <div className="flex items-center space-x-2">
                          <Star className={`w-4 h-4 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                          <span className={`text-sm font-medium ${
                            darkMode ? 'text-cyan-400' : 'text-cyan-600'
                          }`}>
                            {achievement.platform}
                          </span>
                        </div>
                        
                        <span className={`text-sm ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                          •
                        </span>
                        
                        <div className="flex items-center space-x-2">
                          <Calendar className={`w-4 h-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                          <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                            {new Date(achievement.date).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Timeline Dot */}
                  <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 items-center justify-center">
                    <div className={`w-4 h-4 rounded-full ${
                      darkMode ? 'bg-cyan-500 border-4 border-gray-900' : 'bg-cyan-600 border-4 border-gray-50'
                    }`} />
                  </div>

                  {/* Empty Space for Alignment */}
                  <div className="hidden md:block flex-1" />
                </div>
              );
            })}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { 
              label: 'Total Achievements', 
              value: achievements.length,
              icon: Trophy,
              color: 'text-yellow-400'
            },
            { 
              label: 'Platforms', 
              value: [...new Set(achievements.map(a => a.platform))].length,
              icon: Star,
              color: 'text-cyan-400'
            },
            { 
              label: 'This Year', 
              value: achievements.filter(a => 
                new Date(a.date).getFullYear() === new Date().getFullYear()
              ).length,
              icon: Calendar,
              color: 'text-green-400'
            },
            { 
              label: 'Recognition', 
              value: achievements.length,
              icon: Award,
              color: 'text-purple-400'
            }
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div 
                key={index}
                className={`p-6 rounded-xl text-center ${
                  darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
                }`}
              >
                <Icon className={`w-10 h-10 mx-auto mb-3 ${stat.color}`} />
                <div className={`text-3xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {stat.value}
                </div>
                <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Platforms Overview */}
        <div className={`mt-8 p-6 rounded-xl ${
          darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
        }`}>
          <h2 className={`text-xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Active Platforms
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {['HackerOne', 'Bugcrowd', 'TryHackMe', 'HackTheBox'].map((platform, index) => (
              <div 
                key={index}
                className={`p-4 rounded-lg text-center ${
                  darkMode ? 'bg-gray-700' : 'bg-gray-50'
                }`}
              >
                <div className={`text-lg font-bold mb-1 ${
                  darkMode ? 'text-cyan-400' : 'text-cyan-600'
                }`}>
                  {achievements.filter(a => a.platform === platform).length}
                </div>
                <div className={`text-xs sm:text-sm ${
                  darkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  {platform}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AchievementsPage;