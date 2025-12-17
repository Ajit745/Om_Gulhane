// src/pages/LoginPage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Lock, Mail, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { AuthService } from '../services/authService';

function LoginPage({ darkMode, setIsAuthenticated }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    setTimeout(() => {
      const result = AuthService.login(email, password);
      
      if (result.success) {
        setIsAuthenticated(true);
        navigate('/admin');
      } else {
        setError(result.error);
      }
      
      setLoading(false);
    }, 500);
  };

  return (
    <div className={`min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 ${
      darkMode ? 'bg-gray-900' : 'bg-gray-50'
    }`}>
      <div className="max-w-md w-full">
        <div className={`p-6 sm:p-8 rounded-2xl shadow-2xl ${
          darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
        }`}>
          {/* Header */}
          <div className="text-center mb-8">
            <Shield className={`w-16 h-16 mx-auto mb-4 ${
              darkMode ? 'text-cyan-400' : 'text-cyan-600'
            }`} />
            <h2 className={`text-2xl sm:text-3xl font-bold ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Admin Login
            </h2>
            <p className={`mt-2 text-sm ${
              darkMode ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Sign in to manage your portfolio
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-600 bg-opacity-20 border border-red-600 rounded-lg flex items-start space-x-3">
              <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <p className="text-red-400 text-sm">{error}</p>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <div>
              <label className={`block text-sm font-medium mb-2 ${
                darkMode ? 'text-gray-300' : 'text-gray-700'
              }`}>
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className={`w-5 h-5 ${
                    darkMode ? 'text-gray-400' : 'text-gray-500'
                  }`} />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`w-full pl-10 pr-4 py-3 rounded-lg ${
                    darkMode 
                      ? 'bg-gray-700 text-white border-gray-600 focus:border-cyan-500' 
                      : 'bg-gray-50 text-gray-900 border-gray-300 focus:border-cyan-500'
                  } border focus:ring-2 focus:ring-cyan-500 focus:ring-opacity-50 outline-none transition-colors`}
                  placeholder="admin@example.com"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className={`block text-sm font-medium mb-2 ${
                darkMode ? 'text-gray-300' : 'text-gray-700'
              }`}>
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className={`w-5 h-5 ${
                    darkMode ? 'text-gray-400' : 'text-gray-500'
                  }`} />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`w-full pl-10 pr-12 py-3 rounded-lg ${
                    darkMode 
                      ? 'bg-gray-700 text-white border-gray-600 focus:border-cyan-500' 
                      : 'bg-gray-50 text-gray-900 border-gray-300 focus:border-cyan-500'
                  } border focus:ring-2 focus:ring-cyan-500 focus:ring-opacity-50 outline-none transition-colors`}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                >
                  {showPassword ? (
                    <EyeOff className={`w-5 h-5 ${
                      darkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-500 hover:text-gray-600'
                    } transition-colors`} />
                  ) : (
                    <Eye className={`w-5 h-5 ${
                      darkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-500 hover:text-gray-600'
                    } transition-colors`} />
                  )}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors font-semibold flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <Lock className="w-5 h-5" />
                  <span>Sign In</span>
                </>
              )}
            </button>
          </form>

          {/* Demo Credentials */}
          <div className={`mt-6 p-4 rounded-lg ${
            darkMode ? 'bg-gray-700 border border-gray-600' : 'bg-gray-50 border border-gray-200'
          }`}>
            <p className={`text-xs ${
              darkMode ? 'text-gray-400' : 'text-gray-600'
            } mb-2`}>
              <strong>Demo Credentials:</strong>
            </p>
            <div className={`text-xs ${
              darkMode ? 'text-gray-300' : 'text-gray-700'
            } space-y-1`}>
              <p><strong>Email:</strong> gulhaneom333@gmail.com</p>
              <p><strong>Password:</strong> admin123</p>
            </div>
          </div>

          {/* Security Note */}
          <div className={`mt-6 p-4 rounded-lg ${
            darkMode ? 'bg-blue-900 bg-opacity-20 border border-blue-600' : 'bg-blue-50 border border-blue-200'
          }`}>
            <div className="flex items-start space-x-3">
              <Shield className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                darkMode ? 'text-blue-400' : 'text-blue-600'
              }`} />
              <p className={`text-xs ${
                darkMode ? 'text-blue-300' : 'text-blue-700'
              }`}>
                This is a demo admin panel. In production, change the default credentials and implement proper authentication with a backend server.
              </p>
            </div>
          </div>

          {/* Back to Home */}
          <div className="mt-6 text-center">
            <button
              onClick={() => navigate('/')}
              className={`text-sm ${
                darkMode ? 'text-gray-400 hover:text-cyan-400' : 'text-gray-600 hover:text-cyan-600'
              } transition-colors`}
            >
              ← Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;