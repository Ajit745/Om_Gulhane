// src/pages/admin/AdminSkills.jsx
import React, { useState } from 'react';
import { Plus, Edit, Trash2, Code } from 'lucide-react';
import { StorageService } from '../../services/storageService';

function AdminSkills({ darkMode }) {
  const [skills, setSkills] = useState(StorageService.getSkills());
  const [showForm, setShowForm] = useState(false);
  const [editingSkill, setEditingSkill] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    proficiency: 'Intermediate'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingSkill) {
      // Update existing skill
      const updated = skills.map(s => 
        s.id === editingSkill.id ? { ...formData, id: s.id } : s
      );
      setSkills(updated);
      StorageService.saveSkills(updated);
    } else {
      // Add new skill
      const newSkill = {
        ...formData,
        id: Date.now().toString()
      };
      const updated = [...skills, newSkill];
      setSkills(updated);
      StorageService.saveSkills(updated);
    }
    
    // Reset form
    setShowForm(false);
    setEditingSkill(null);
    setFormData({ name: '', category: '', proficiency: 'Intermediate' });
  };

  const handleEdit = (skill) => {
    setEditingSkill(skill);
    setFormData(skill);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this skill?')) {
      const updated = skills.filter(s => s.id !== id);
      setSkills(updated);
      StorageService.saveSkills(updated);
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingSkill(null);
    setFormData({ name: '', category: '', proficiency: 'Intermediate' });
  };

  return (
    <div className={`min-h-screen py-8 px-4 sm:px-6 lg:px-8 ${
      darkMode ? 'bg-gray-900' : 'bg-gray-50'
    }`}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 sm:mb-8 gap-4">
          <div>
            <h1 className={`text-2xl sm:text-3xl font-bold ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Manage Skills
            </h1>
            <p className={`mt-2 text-sm sm:text-base ${
              darkMode ? 'text-gray-400' : 'text-gray-600'
            }`}>
              {skills.length} skills total
            </p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="px-6 py-3 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors font-semibold flex items-center justify-center space-x-2"
          >
            <Plus className="w-5 h-5" />
            <span>Add Skill</span>
          </button>
        </div>

        {/* Add/Edit Form */}
        {showForm && (
          <div className={`mb-6 p-6 rounded-xl ${
            darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
          } shadow-xl`}>
            <h2 className={`text-xl font-bold mb-4 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              {editingSkill ? 'Edit Skill' : 'Add New Skill'}
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Skill Name */}
                <div>
                  <label className={`block text-sm font-medium mb-2 ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Skill Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={`w-full px-4 py-2 rounded-lg ${
                      darkMode ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'
                    } border focus:ring-2 focus:ring-cyan-500 outline-none`}
                    placeholder="e.g., Burp Suite"
                  />
                </div>

                {/* Category */}
                <div>
                  <label className={`block text-sm font-medium mb-2 ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Category *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className={`w-full px-4 py-2 rounded-lg ${
                      darkMode ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'
                    } border focus:ring-2 focus:ring-cyan-500 outline-none`}
                    placeholder="e.g., Security Tools"
                  />
                </div>
              </div>

              {/* Proficiency */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Proficiency Level *
                </label>
                <select
                  value={formData.proficiency}
                  onChange={(e) => setFormData({ ...formData, proficiency: e.target.value })}
                  className={`w-full px-4 py-2 rounded-lg ${
                    darkMode ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'
                  } border focus:ring-2 focus:ring-cyan-500 outline-none`}
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                  <option value="Expert">Expert</option>
                </select>
              </div>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  className="flex-1 px-6 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors font-semibold"
                >
                  {editingSkill ? 'Update Skill' : 'Add Skill'}
                </button>
                <button
                  type="button"
                  onClick={handleCancel}
                  className={`flex-1 sm:flex-none px-6 py-2 rounded-lg font-semibold transition-colors ${
                    darkMode ? 'bg-gray-700 text-white hover:bg-gray-600' : 'bg-gray-200 text-gray-900 hover:bg-gray-300'
                  }`}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skills.map(skill => (
            <div 
              key={skill.id} 
              className={`p-4 sm:p-6 rounded-xl ${
                darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
              } shadow-lg hover:shadow-xl transition-all`}
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className={`font-semibold text-base sm:text-lg ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {skill.name}
                </h3>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  skill.proficiency === 'Expert' ? 'bg-green-600 text-white' :
                  skill.proficiency === 'Advanced' ? 'bg-blue-600 text-white' :
                  skill.proficiency === 'Intermediate' ? 'bg-yellow-600 text-white' :
                  'bg-gray-600 text-white'
                }`}>
                  {skill.proficiency}
                </span>
              </div>
              
              <p className={`text-sm mb-4 ${
                darkMode ? 'text-gray-400' : 'text-gray-600'
              }`}>
                {skill.category}
              </p>
              
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(skill)}
                  className={`flex-1 px-3 py-2 rounded-lg transition-colors flex items-center justify-center space-x-2 ${
                    darkMode ? 'bg-cyan-600 hover:bg-cyan-700' : 'bg-cyan-600 hover:bg-cyan-700'
                  } text-white text-sm font-medium`}
                >
                  <Edit className="w-4 h-4" />
                  <span>Edit</span>
                </button>
                <button
                  onClick={() => handleDelete(skill.id)}
                  className="flex-1 px-3 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors flex items-center justify-center space-x-2 text-sm font-medium"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {skills.length === 0 && (
          <div className={`text-center py-12 ${
            darkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>
            <Code className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p className="text-lg">No skills added yet</p>
            <button
              onClick={() => setShowForm(true)}
              className="mt-4 px-6 py-3 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors"
            >
              Add Your First Skill
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminSkills;