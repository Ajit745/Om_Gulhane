// src/App.js
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import { AuthService } from './services/authService';

// Import Pages
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import SkillsPage from './pages/SkillsPage';
import CertificatesPage from './pages/CertificatesPage';
import AchievementsPage from './pages/AchievementsPage';
import ProjectsPage from './pages/ProjectsPage';
import ContactPage from './pages/ContactPage';
import LoginPage from './pages/LoginPage';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminProfile from './pages/admin/AdminProfile';
import AdminSkills from './pages/admin/AdminSkills';
import AdminCertificates from './pages/admin/AdminCertificates';
import AdminAchievements from './pages/admin/AdminAchievements';
import AdminProjects from './pages/admin/AdminProjects';
import AdminMessages from './pages/admin/AdminMessages';
import AdminStats from './pages/admin/AdminStats';

// Protected Route Component
function ProtectedRoute({ children }) {
  const isAuthenticated = AuthService.isAuthenticated();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

// Layout wrapper to hide footer on admin pages
function Layout({ darkMode, children, isAuthenticated, setIsAuthenticated, setDarkMode }) {
  const location = useLocation();
  const isAdminPage = location.pathname.startsWith('/admin');
  const isLoginPage = location.pathname === '/login';

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Navbar 
          darkMode={darkMode} 
          setDarkMode={setDarkMode}
          isAuthenticated={isAuthenticated}
          setIsAuthenticated={setIsAuthenticated}
        />
        
        <main className="pt-16 min-h-screen">
          {children}
        </main>
        
        {!isAdminPage && !isLoginPage && <Footer darkMode={darkMode} />}
      </div>
    </div>
  );
}

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved !== null ? JSON.parse(saved) : true;
  });
  
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check authentication on mount
  useEffect(() => {
    setIsAuthenticated(AuthService.isAuthenticated());
  }, []);

  // Save dark mode preference
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  // Refresh session periodically
  useEffect(() => {
    const interval = setInterval(() => {
      if (AuthService.isAuthenticated()) {
        AuthService.refreshSession();
      }
    }, 5 * 60 * 1000); // Every 5 minutes

    return () => clearInterval(interval);
  }, []);

  return (
    <Router>
      <Layout 
        darkMode={darkMode} 
        setDarkMode={setDarkMode}
        isAuthenticated={isAuthenticated}
        setIsAuthenticated={setIsAuthenticated}
      >
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage darkMode={darkMode} />} />
          <Route path="/about" element={<AboutPage darkMode={darkMode} />} />
          <Route path="/skills" element={<SkillsPage darkMode={darkMode} />} />
          <Route path="/certificates" element={<CertificatesPage darkMode={darkMode} />} />
          <Route path="/achievements" element={<AchievementsPage darkMode={darkMode} />} />
          <Route path="/projects" element={<ProjectsPage darkMode={darkMode} />} />
          <Route path="/contact" element={<ContactPage darkMode={darkMode} />} />
          <Route 
            path="/login" 
            element={<LoginPage darkMode={darkMode} setIsAuthenticated={setIsAuthenticated} />} 
          />

          {/* Admin Routes (Protected) */}
          <Route 
            path="/admin" 
            element={
              <ProtectedRoute>
                <AdminDashboard darkMode={darkMode} />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/profile" 
            element={
              <ProtectedRoute>
                <AdminProfile darkMode={darkMode} />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/skills" 
            element={
              <ProtectedRoute>
                <AdminSkills darkMode={darkMode} />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/certificates" 
            element={
              <ProtectedRoute>
                <AdminCertificates darkMode={darkMode} />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/achievements" 
            element={
              <ProtectedRoute>
                <AdminAchievements darkMode={darkMode} />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/projects" 
            element={
              <ProtectedRoute>
                <AdminProjects darkMode={darkMode} />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/messages" 
            element={
              <ProtectedRoute>
                <AdminMessages darkMode={darkMode} />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/stats" 
            element={
              <ProtectedRoute>
                <AdminStats darkMode={darkMode} />
              </ProtectedRoute>
            } 
          />

          {/* 404 - Redirect to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
}export default App;