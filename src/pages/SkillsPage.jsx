// src/pages/SkillsPage.jsx
import React from 'react';
import { StorageService } from '../services/storageService';

function SkillsPage({ darkMode }) {
  const skills = StorageService.getSkills();
  const categories = [...new Set(skills.map(s => s.category))];

  const getProficiencyWidth = (proficiency) => {
    switch(proficiency) {
      case 'Expert': return '100%';
      case 'Advanced': return '75%';
      case 'Intermediate': return '50%';
      case 'Beginner': return '25%';
      default: return '50%';
    }
  };

  const getProficiencyColor = (proficiency) => {
    switch(proficiency) {
      case 'Expert': return 'bg-green-600';
      case 'Advanced': return 'bg-blue-600';
      case 'Intermediate': return 'bg-yellow-600';
      case 'Beginner': return 'bg-gray-600';
      default: return 'bg-gray-600';
    }
  };

  return (
    <div className={`py-12 sm:py-16 lg:py-20 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <h1 className={`text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Skills & Tools
          </h1>
          <p className={`text-base sm:text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'} px-4`}>
            My technical expertise in cybersecurity and penetration testing
          </p>
        </div>

        {/* Skills by Category */}
        {categories.map(category => {
          const categorySkills = skills.filter(s => s.category === category);
          
          return (
            <div key={category} className="mb-8 sm:mb-12">
              {/* Category Header */}
              <h2 className={`text-xl sm:text-2xl font-bold mb-4 sm:mb-6 ${
                darkMode ? 'text-cyan-400' : 'text-cyan-600'
              }`}>
                {category}
              </h2>
              
              {/* Skills Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {categorySkills.map(skill => (
                  <div 
                    key={skill.id} 
                    className={`p-4 sm:p-6 rounded-xl ${
                      darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
                    } hover:shadow-xl transition-all transform hover:-translate-y-1`}
                  >
                    {/* Skill Header */}
                    <div className="flex items-center justify-between mb-3">
                      <h3 className={`font-semibold text-base sm:text-lg ${
                        darkMode ? 'text-white' : 'text-gray-900'
                      }`}>
                        {skill.name}
                      </h3>
                      <span className={`px-2 sm:px-3 py-1 rounded-full text-xs font-medium ${
                        skill.proficiency === 'Expert' 
                          ? 'bg-green-600 text-white'
                          : skill.proficiency === 'Advanced'
                          ? 'bg-blue-600 text-white'
                          : skill.proficiency === 'Intermediate'
                          ? 'bg-yellow-600 text-white'
                          : 'bg-gray-600 text-white'
                      }`}>
                        {skill.proficiency}
                      </span>
                    </div>
                    
                    {/* Progress Bar */}
                    <div className={`h-2 rounded-full ${
                      darkMode ? 'bg-gray-700' : 'bg-gray-200'
                    } overflow-hidden`}>
                      <div 
                        className={`h-full rounded-full transition-all duration-500 ${
                          getProficiencyColor(skill.proficiency)
                        }`}
                        style={{ width: getProficiencyWidth(skill.proficiency) }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        {/* Skills Legend */}
        <div className={`mt-12 p-6 rounded-xl ${
          darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
        }`}>
          <h3 className={`text-lg font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Proficiency Levels
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { level: 'Expert', color: 'bg-green-600', description: 'Advanced knowledge & experience' },
              { level: 'Advanced', color: 'bg-blue-600', description: 'Strong practical skills' },
              { level: 'Intermediate', color: 'bg-yellow-600', description: 'Good working knowledge' },
              { level: 'Beginner', color: 'bg-gray-600', description: 'Learning & practicing' }
            ].map(item => (
              <div key={item.level} className="flex items-start space-x-3">
                <div className={`w-4 h-4 rounded-full ${item.color} mt-1 flex-shrink-0`} />
                <div>
                  <div className={`font-semibold text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {item.level}
                  </div>
                  <div className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {item.description}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Summary */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'Total Skills', value: skills.length },
            { label: 'Expert Level', value: skills.filter(s => s.proficiency === 'Expert').length },
            { label: 'Advanced', value: skills.filter(s => s.proficiency === 'Advanced').length },
            { label: 'Categories', value: categories.length }
          ].map((stat, index) => (
            <div 
              key={index}
              className={`p-4 rounded-xl text-center ${
                darkMode ? 'bg-gray-800' : 'bg-white border border-gray-200'
              }`}
            >
              <div className={`text-2xl sm:text-3xl font-bold mb-1 ${
                darkMode ? 'text-cyan-400' : 'text-cyan-600'
              }`}>
                {stat.value}
              </div>
              <div className={`text-xs sm:text-sm ${
                darkMode ? 'text-gray-400' : 'text-gray-600'
              }`}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SkillsPage;