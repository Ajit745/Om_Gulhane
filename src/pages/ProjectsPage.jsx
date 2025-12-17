// src/pages/ProjectsPage.jsx
import React, { useState } from 'react';
import { Briefcase, Github, ExternalLink, Code, CheckCircle, Clock } from 'lucide-react';
import { StorageService } from '../services/storageService';

function ProjectsPage({ darkMode }) {
  const projects = StorageService.getProjects();
  const [filter, setFilter] = useState('All');

  const filters = ['All', 'Completed', 'In Progress'];
  
  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.status === filter);

  return (
    <div className={`py-12 sm:py-16 lg:py-20 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <h1 className={`text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Projects & Labs
          </h1>
          <p className={`text-base sm:text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'} px-4`}>
            Security tools and personal projects I've developed
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {filters.map(filterOption => (
            <button
              key={filterOption}
              onClick={() => setFilter(filterOption)}
              className={`px-4 sm:px-6 py-2 rounded-lg font-medium transition-colors text-sm sm:text-base ${
                filter === filterOption
                  ? 'bg-cyan-600 text-white'
                  : darkMode
                  ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
              }`}
            >
              {filterOption}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
          {filteredProjects.map(project => (
            <div 
              key={project.id} 
              className={`rounded-xl overflow-hidden ${
                darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
              } hover:shadow-2xl transition-all transform hover:-translate-y-1`}
            >
              {/* Project Image */}
              {project.imageUrl && (
                <div className="relative h-48 sm:h-56 overflow-hidden">
                  <img 
                    src={project.imageUrl} 
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      project.status === 'Completed' 
                        ? 'bg-green-600 text-white'
                        : 'bg-blue-600 text-white'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                </div>
              )}

              <div className="p-4 sm:p-6 lg:p-8">
                {/* Project Icon & Status (if no image) */}
                {!project.imageUrl && (
                  <div className="flex items-start justify-between mb-4">
                    <Briefcase className={`w-10 h-10 sm:w-12 sm:h-12 ${
                      darkMode ? 'text-cyan-400' : 'text-cyan-600'
                    } flex-shrink-0`} />
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      project.status === 'Completed' 
                        ? 'bg-green-600 text-white'
                        : 'bg-blue-600 text-white'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                )}
                
                {/* Project Title */}
                <h3 className={`text-lg sm:text-xl lg:text-2xl font-bold mb-3 ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {project.title}
                </h3>
                
                {/* Project Description */}
                <p className={`text-sm sm:text-base mb-4 ${
                  darkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  {project.description}
                </p>
                
                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map(tech => (
                    <span 
                      key={tech} 
                      className={`px-2 sm:px-3 py-1 rounded-full text-xs font-medium ${
                        darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                {/* Project Links */}
                <div className="flex flex-wrap gap-3">
                  {project.githubUrl && (
                    <a 
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors text-sm font-medium ${
                        darkMode 
                          ? 'bg-gray-700 text-white hover:bg-gray-600' 
                          : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                      }`}
                    >
                      <Github className="w-4 h-4" />
                      <span>View Code</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Projects Found */}
        {filteredProjects.length === 0 && (
          <div className={`text-center py-12 ${
            darkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>
            <Code className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p className="text-lg">No projects found for "{filter}" status</p>
          </div>
        )}

        {/* Stats Summary */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { 
              label: 'Total Projects', 
              value: projects.length,
              icon: Briefcase,
              color: 'text-cyan-400'
            },
            { 
              label: 'Completed', 
              value: projects.filter(p => p.status === 'Completed').length,
              icon: CheckCircle,
              color: 'text-green-400'
            },
            { 
              label: 'In Progress', 
              value: projects.filter(p => p.status === 'In Progress').length,
              icon: Clock,
              color: 'text-blue-400'
            },
            { 
              label: 'Technologies', 
              value: [...new Set(projects.flatMap(p => p.technologies))].length,
              icon: Code,
              color: 'text-purple-400'
            }
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div 
                key={index}
                className={`p-4 sm:p-6 rounded-xl text-center ${
                  darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
                }`}
              >
                <Icon className={`w-8 h-8 sm:w-10 sm:h-10 mx-auto mb-3 ${stat.color}`} />
                <div className={`text-2xl sm:text-3xl font-bold mb-1 ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {stat.value}
                </div>
                <div className={`text-xs sm:text-sm ${
                  darkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Technologies Overview */}
        <div className={`mt-8 p-6 rounded-xl ${
          darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
        }`}>
          <h2 className={`text-xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Technologies Used
          </h2>
          <div className="flex flex-wrap gap-2">
            {[...new Set(projects.flatMap(p => p.technologies))].map(tech => (
              <span 
                key={tech}
                className={`px-3 py-2 rounded-lg text-sm font-medium ${
                  darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-700'
                }`}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectsPage;