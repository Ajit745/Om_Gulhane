// src/pages/admin/AdminDashboard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Code, Award, Trophy, Briefcase, MessageSquare, Bug, User, TrendingUp, Calendar, CheckCircle } from 'lucide-react';
import { StorageService } from '../../services/storageService';

function AdminDashboard({ darkMode }) {
  const skills = StorageService.getSkills();
  const certificates = StorageService.getCertificates();
  const achievements = StorageService.getAchievements();
  const projects = StorageService.getProjects();
  const messages = StorageService.getMessages();
  const stats = StorageService.getStats();
  
  const unreadMessages = messages.filter(m => !m.read).length;

  const dashboardCards = [
    { 
      title: 'Skills', 
      count: skills.length, 
      icon: Code, 
      color: 'cyan',
      bgColor: darkMode ? 'bg-cyan-900 bg-opacity-20' : 'bg-cyan-50',
      iconColor: 'text-cyan-400',
      link: '/admin/skills'
    },
    { 
      title: 'Certificates', 
      count: certificates.length, 
      icon: Award, 
      color: 'yellow',
      bgColor: darkMode ? 'bg-yellow-900 bg-opacity-20' : 'bg-yellow-50',
      iconColor: 'text-yellow-400',
      link: '/admin/certificates'
    },
    { 
      title: 'Achievements', 
      count: achievements.length, 
      icon: Trophy, 
      color: 'green',
      bgColor: darkMode ? 'bg-green-900 bg-opacity-20' : 'bg-green-50',
      iconColor: 'text-green-400',
      link: '/admin/achievements'
    },
    { 
      title: 'Projects', 
      count: projects.length, 
      icon: Briefcase, 
      color: 'blue',
      bgColor: darkMode ? 'bg-blue-900 bg-opacity-20' : 'bg-blue-50',
      iconColor: 'text-blue-400',
      link: '/admin/projects'
    },
    { 
      title: 'Messages', 
      count: messages.length,
      badge: unreadMessages > 0 ? unreadMessages : null,
      icon: MessageSquare, 
      color: 'red',
      bgColor: darkMode ? 'bg-red-900 bg-opacity-20' : 'bg-red-50',
      iconColor: 'text-red-400',
      link: '/admin/messages'
    },
    { 
      title: 'Total Reports', 
      count: stats.totalReports, 
      icon: Bug, 
      color: 'purple',
      bgColor: darkMode ? 'bg-purple-900 bg-opacity-20' : 'bg-purple-50',
      iconColor: 'text-purple-400',
      link: null
    }
  ];

  return (
    <div className={`min-h-screen py-8 px-4 sm:px-6 lg:px-8 ${
      darkMode ? 'bg-gray-900' : 'bg-gray-50'
    }`}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className={`text-3xl sm:text-4xl font-bold ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Dashboard
          </h1>
          <p className={`mt-2 text-base sm:text-lg ${
            darkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Welcome back! Manage your portfolio content
          </p>
        </div>

        {/* Stats Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8">
          {dashboardCards.map(card => {
            const Icon = card.icon;
            
            const CardContent = (
              <div className={`p-6 rounded-xl ${card.bgColor} ${
                darkMode ? 'border border-gray-700' : 'border border-gray-200'
              } ${card.link ? 'hover:shadow-xl transform hover:-translate-y-1 cursor-pointer' : ''} transition-all`}>
                <div className="flex items-center justify-between mb-4">
                  <Icon className={`w-10 h-10 ${card.iconColor}`} />
                  {card.badge && (
                    <span className="px-2 py-1 bg-red-600 text-white text-xs rounded-full font-bold">
                      {card.badge}
                    </span>
                  )}
                </div>
                <div className={`text-3xl font-bold mb-1 ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {card.count}
                </div>
                <div className={`text-sm ${
                  darkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  {card.title}
                </div>
              </div>
            );

            return card.link ? (
              <Link key={card.title} to={card.link}>
                {CardContent}
              </Link>
            ) : (
              <div key={card.title}>
                {CardContent}
              </div>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className={`text-xl sm:text-2xl font-bold mb-4 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Add Certificate', link: '/admin/certificates', icon: Award },
              { label: 'Add Skill', link: '/admin/skills', icon: Code },
              { label: 'Add Achievement', link: '/admin/achievements', icon: Trophy },
              { label: 'Add Project', link: '/admin/projects', icon: Briefcase }
            ].map(action => {
              const Icon = action.icon;
              return (
                <Link
                  key={action.label}
                  to={action.link}
                  className={`p-4 rounded-lg flex items-center space-x-3 transition-all transform hover:scale-105 ${
                    darkMode 
                      ? 'bg-cyan-600 hover:bg-cyan-700 text-white' 
                      : 'bg-cyan-600 hover:bg-cyan-700 text-white'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{action.label}</span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Recent Activity & Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Bug Bounty Stats */}
          <div className={`p-6 rounded-xl ${
            darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
          }`}>
            <div className="flex items-center justify-between mb-6">
              <h3 className={`text-lg font-bold ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                Bug Bounty Statistics
              </h3>
              <TrendingUp className={`w-5 h-5 ${
                darkMode ? 'text-cyan-400' : 'text-cyan-600'
              }`} />
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                  Total Reports
                </span>
                <span className={`text-xl font-bold ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {stats.totalReports}
                </span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                  Valid Reports
                </span>
                <span className={`text-xl font-bold ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {stats.validReports}
                </span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                  Total Bounty
                </span>
                <span className={`text-xl font-bold ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  ${stats.totalBounty}
                </span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                  Success Rate
                </span>
                <span className={`text-xl font-bold ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {Math.round((stats.validReports / stats.totalReports) * 100)}%
                </span>
              </div>
            </div>
          </div>

          {/* Recent Messages */}
          <div className={`p-6 rounded-xl ${
            darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
          }`}>
            <div className="flex items-center justify-between mb-6">
              <h3 className={`text-lg font-bold ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                Recent Messages
              </h3>
              <Link 
                to="/admin/messages"
                className={`text-sm ${
                  darkMode ? 'text-cyan-400 hover:text-cyan-300' : 'text-cyan-600 hover:text-cyan-700'
                } transition-colors`}
              >
                View All →
              </Link>
            </div>
            
            {messages.length === 0 ? (
              <div className="text-center py-8">
                <MessageSquare className={`w-12 h-12 mx-auto mb-3 ${
                  darkMode ? 'text-gray-600' : 'text-gray-400'
                }`} />
                <p className={`text-sm ${
                  darkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  No messages yet
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {messages.slice(0, 4).map(message => (
                  <div 
                    key={message.id}
                    className={`p-3 rounded-lg ${
                      darkMode ? 'bg-gray-700' : 'bg-gray-50'
                    } ${!message.read ? 'border-l-4 border-cyan-500' : ''}`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <p className={`font-medium text-sm truncate ${
                          darkMode ? 'text-white' : 'text-gray-900'
                        }`}>
                          {message.name}
                        </p>
                        <p className={`text-xs truncate ${
                          darkMode ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                          {message.subject}
                        </p>
                      </div>
                      {!message.read && (
                        <span className="ml-2 w-2 h-2 bg-cyan-500 rounded-full flex-shrink-0 mt-1" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Content Summary */}
        <div className={`mt-6 p-6 rounded-xl ${
          darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
        }`}>
          <h3 className={`text-lg font-bold mb-4 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Content Overview
          </h3>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'Expert Skills', value: skills.filter(s => s.proficiency === 'Expert').length, icon: CheckCircle },
              { label: 'Completed Projects', value: projects.filter(p => p.status === 'Completed').length, icon: CheckCircle },
              { label: 'This Year Certs', value: certificates.filter(c => new Date(c.issueDate).getFullYear() === new Date().getFullYear()).length, icon: Calendar },
              { label: 'Unread Messages', value: unreadMessages, icon: MessageSquare }
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className={`p-4 rounded-lg text-center ${
                  darkMode ? 'bg-gray-700' : 'bg-gray-50'
                }`}>
                  <Icon className={`w-6 h-6 mx-auto mb-2 ${
                    darkMode ? 'text-cyan-400' : 'text-cyan-600'
                  }`} />
                  <div className={`text-2xl font-bold mb-1 ${
                    darkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    {item.value}
                  </div>
                  <div className={`text-xs ${
                    darkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    {item.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;