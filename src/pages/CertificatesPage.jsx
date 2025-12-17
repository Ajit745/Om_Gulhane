// src/pages/CertificatesPage.jsx
import React from 'react';
import { Award, ExternalLink, Calendar, FileText } from 'lucide-react';
import { StorageService } from '../services/storageService';

function CertificatesPage({ darkMode }) {
  const certificates = StorageService.getCertificates();

  return (
    <div className={`py-12 sm:py-16 lg:py-20 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <h1 className={`text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Certificates & Credentials
          </h1>
          <p className={`text-base sm:text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'} px-4`}>
            Professional certifications and completed training programs
          </p>
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
          {certificates.map(cert => (
            <div 
              key={cert.id} 
              className={`rounded-xl overflow-hidden ${
                darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
              } hover:shadow-2xl transition-all transform hover:-translate-y-1`}
            >
              {/* Certificate Image */}
              {cert.imageUrl && (
                <div className="relative h-48 sm:h-56 overflow-hidden">
                  <img 
                    src={cert.imageUrl} 
                    alt={cert.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-600 text-white">
                      Certified
                    </span>
                  </div>
                </div>
              )}

              <div className="p-4 sm:p-6 lg:p-8">
                {/* Award Icon (if no image) */}
                {!cert.imageUrl && (
                  <div className="flex items-start justify-between mb-4">
                    <Award className={`w-10 h-10 sm:w-12 sm:h-12 ${
                      darkMode ? 'text-yellow-400' : 'text-yellow-600'
                    } flex-shrink-0`} />
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-600 text-white">
                      Certified
                    </span>
                  </div>
                )}
                
                {/* Certificate Title */}
                <h3 className={`text-lg sm:text-xl font-bold mb-2 ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {cert.title}
                </h3>
                
                {/* Issuer */}
                <p className={`text-base sm:text-lg font-semibold mb-3 ${
                  darkMode ? 'text-cyan-400' : 'text-cyan-600'
                }`}>
                  {cert.issuer}
                </p>
                
                {/* Description */}
                <p className={`text-sm sm:text-base mb-4 ${
                  darkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  {cert.description}
                </p>
                
                {/* Certificate Details */}
                <div className="space-y-2 mb-4">
                  {/* Issue Date */}
                  <div className="flex items-center space-x-2">
                    <Calendar className={`w-4 h-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                    <span className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      Issued: {new Date(cert.issueDate).toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </span>
                  </div>
                  
                  {/* Credential ID */}
                  {cert.credentialId && (
                    <div className="flex items-center space-x-2">
                      <FileText className={`w-4 h-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                      <span className={`text-xs sm:text-sm font-mono ${
                        darkMode ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        ID: {cert.credentialId}
                      </span>
                    </div>
                  )}
                </div>

                {/* View Certificate Link */}
                {cert.pdfUrl && (
                  <a 
                    href={cert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center space-x-2 text-sm font-medium ${
                      darkMode ? 'text-cyan-400 hover:text-cyan-300' : 'text-cyan-600 hover:text-cyan-700'
                    } transition-colors`}
                  >
                    <span>View Certificate</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Stats Summary */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: 'Total Certifications', value: certificates.length },
            { label: 'Certified This Year', value: certificates.filter(c => 
              new Date(c.issueDate).getFullYear() === new Date().getFullYear()
            ).length },
            { label: 'Active Credentials', value: certificates.length }
          ].map((stat, index) => (
            <div 
              key={index}
              className={`p-6 rounded-xl text-center ${
                darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
              }`}
            >
              <div className={`text-3xl sm:text-4xl font-bold mb-2 ${
                darkMode ? 'text-cyan-400' : 'text-cyan-600'
              }`}>
                {stat.value}
              </div>
              <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Upcoming Certifications */}
        <div className={`mt-8 p-6 rounded-xl ${
          darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
        }`}>
          <h2 className={`text-xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Upcoming Certifications
          </h2>
          <div className="space-y-2">
            {[
              'ISC2 CC (Certified in Cybersecurity)',
              'ISO 27001 Information Security',
              'ISO 42001 AI Management System'
            ].map((cert, index) => (
              <div 
                key={index}
                className={`flex items-center space-x-3 p-3 rounded-lg ${
                  darkMode ? 'bg-gray-700' : 'bg-gray-50'
                }`}
              >
                <div className="w-2 h-2 rounded-full bg-cyan-500" />
                <span className={`text-sm sm:text-base ${
                  darkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  {cert}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CertificatesPage;