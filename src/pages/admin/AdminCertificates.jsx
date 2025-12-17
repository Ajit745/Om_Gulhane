// src/pages/admin/AdminCertificates.jsx
import React, { useState } from 'react';
import { Plus, Edit, Trash2, Award } from 'lucide-react';
import { StorageService } from '../../services/storageService';

function AdminCertificates({ darkMode }) {
  const [certificates, setCertificates] = useState(StorageService.getCertificates());
  const [showForm, setShowForm] = useState(false);
  const [editingCert, setEditingCert] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    issuer: '',
    issueDate: '',
    credentialId: '',
    description: '',
    imageUrl: '',
    pdfUrl: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingCert) {
      const updated = certificates.map(c => 
        c.id === editingCert.id ? { ...formData, id: c.id } : c
      );
      setCertificates(updated);
      StorageService.saveCertificates(updated);
    } else {
      const newCert = { ...formData, id: Date.now().toString() };
      const updated = [...certificates, newCert];
      setCertificates(updated);
      StorageService.saveCertificates(updated);
    }
    
    setShowForm(false);
    setEditingCert(null);
    setFormData({ title: '', issuer: '', issueDate: '', credentialId: '', description: '', imageUrl: '', pdfUrl: '' });
  };

  const handleEdit = (cert) => {
    setEditingCert(cert);
    setFormData(cert);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this certificate?')) {
      const updated = certificates.filter(c => c.id !== id);
      setCertificates(updated);
      StorageService.saveCertificates(updated);
    }
  };

  return (
    <div className={`min-h-screen py-8 px-4 sm:px-6 lg:px-8 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
          <div>
            <h1 className={`text-2xl sm:text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Manage Certificates
            </h1>
            <p className={`mt-2 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              {certificates.length} certificates total
            </p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="px-6 py-3 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors font-semibold flex items-center justify-center space-x-2"
          >
            <Plus className="w-5 h-5" />
            <span>Add Certificate</span>
          </button>
        </div>

        {showForm && (
          <div className={`mb-6 p-6 rounded-xl ${darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'} shadow-xl`}>
            <h2 className={`text-xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              {editingCert ? 'Edit Certificate' : 'Add New Certificate'}
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Certificate Title *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className={`w-full px-4 py-2 rounded-lg ${darkMode ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border focus:ring-2 focus:ring-cyan-500 outline-none`}
                  placeholder="e.g., Certified Ethical Hacker"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Issuer *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.issuer}
                    onChange={(e) => setFormData({ ...formData, issuer: e.target.value })}
                    className={`w-full px-4 py-2 rounded-lg ${darkMode ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border focus:ring-2 focus:ring-cyan-500 outline-none`}
                    placeholder="e.g., EC-Council"
                  />
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Issue Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.issueDate}
                    onChange={(e) => setFormData({ ...formData, issueDate: e.target.value })}
                    className={`w-full px-4 py-2 rounded-lg ${darkMode ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border focus:ring-2 focus:ring-cyan-500 outline-none`}
                  />
                </div>
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Credential ID
                </label>
                <input
                  type="text"
                  value={formData.credentialId}
                  onChange={(e) => setFormData({ ...formData, credentialId: e.target.value })}
                  className={`w-full px-4 py-2 rounded-lg ${darkMode ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border focus:ring-2 focus:ring-cyan-500 outline-none`}
                  placeholder="Optional credential ID"
                />
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Description
                </label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className={`w-full px-4 py-2 rounded-lg ${darkMode ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border focus:ring-2 focus:ring-cyan-500 outline-none resize-none`}
                  placeholder="Brief description"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Image URL
                  </label>
                  <input
                    type="url"
                    value={formData.imageUrl}
                    onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                    className={`w-full px-4 py-2 rounded-lg ${darkMode ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border focus:ring-2 focus:ring-cyan-500 outline-none`}
                    placeholder="https://..."
                  />
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    PDF URL
                  </label>
                  <input
                    type="url"
                    value={formData.pdfUrl}
                    onChange={(e) => setFormData({ ...formData, pdfUrl: e.target.value })}
                    className={`w-full px-4 py-2 rounded-lg ${darkMode ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border focus:ring-2 focus:ring-cyan-500 outline-none`}
                    placeholder="https://..."
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  className="flex-1 px-6 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors font-semibold"
                >
                  {editingCert ? 'Update' : 'Add'} Certificate
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setEditingCert(null);
                    setFormData({ title: '', issuer: '', issueDate: '', credentialId: '', description: '', imageUrl: '', pdfUrl: '' });
                  }}
                  className={`flex-1 sm:flex-none px-6 py-2 rounded-lg font-semibold transition-colors ${darkMode ? 'bg-gray-700 text-white hover:bg-gray-600' : 'bg-gray-200 text-gray-900 hover:bg-gray-300'}`}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {certificates.map(cert => (
            <div key={cert.id} className={`p-6 rounded-xl ${darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'} shadow-lg`}>
              <div className="flex items-start justify-between mb-4">
                <Award className={`w-10 h-10 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-600 text-white">
                  Certified
                </span>
              </div>
              
              <h3 className={`text-lg font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {cert.title}
              </h3>
              
              <p className={`text-base font-semibold mb-2 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`}>
                {cert.issuer}
              </p>
              
              <p className={`text-sm mb-3 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                {cert.description}
              </p>
              
              <div className="flex items-center justify-between text-xs mb-4">
                <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>
                  {new Date(cert.issueDate).toLocaleDateString()}
                </span>
                {cert.credentialId && (
                  <span className={`font-mono ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    {cert.credentialId}
                  </span>
                )}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(cert)}
                  className="flex-1 px-3 py-2 bg-cyan-600 hover:bg-cyan-700 text-white rounded-lg transition-colors flex items-center justify-center space-x-2 text-sm font-medium"
                >
                  <Edit className="w-4 h-4" />
                  <span>Edit</span>
                </button>
                <button
                  onClick={() => handleDelete(cert.id)}
                  className="flex-1 px-3 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors flex items-center justify-center space-x-2 text-sm font-medium"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AdminCertificates;