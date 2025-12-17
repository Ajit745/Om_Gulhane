// src/services/authService.js
// Authentication service for admin login

export const AuthService = {
  /**
   * Login with email and password
   * @param {string} email - Admin email
   * @param {string} password - Admin password
   * @returns {Object} - { success: boolean, error?: string }
   */
  login: (email, password) => {
    // Demo credentials - CHANGE THESE IN PRODUCTION
    const ADMIN_EMAIL = 'gulhaneom333@gmail.com';
    const ADMIN_PASSWORD = 'admin123';
    
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      // Generate a simple token (in production, use JWT from backend)
      const token = 'auth_token_' + Date.now() + '_' + Math.random().toString(36);
      const expiresAt = Date.now() + (24 * 60 * 60 * 1000); // 24 hours
      
      // Store auth data
      localStorage.setItem('auth_token', token);
      localStorage.setItem('auth_expires', expiresAt.toString());
      localStorage.setItem('admin_email', email);
      
      return { success: true };
    }
    
    return { 
      success: false, 
      error: 'Invalid email or password. Please try again.' 
    };
  },

  /**
   * Logout the current user
   */
  logout: () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_expires');
    localStorage.removeItem('admin_email');
  },

  /**
   * Check if user is authenticated
   * @returns {boolean}
   */
  isAuthenticated: () => {
    const token = localStorage.getItem('auth_token');
    const expiresAt = localStorage.getItem('auth_expires');
    
    if (!token || !expiresAt) {
      return false;
    }
    
    // Check if token is expired
    if (Date.now() > parseInt(expiresAt)) {
      AuthService.logout();
      return false;
    }
    
    return true;
  },

  /**
   * Get current admin email
   * @returns {string|null}
   */
  getCurrentUser: () => {
    if (AuthService.isAuthenticated()) {
      return localStorage.getItem('admin_email');
    }
    return null;
  },

  /**
   * Refresh token expiry (extend session)
   */
  refreshSession: () => {
    if (AuthService.isAuthenticated()) {
      const expiresAt = Date.now() + (24 * 60 * 60 * 1000); // Extend by 24 hours
      localStorage.setItem('auth_expires', expiresAt.toString());
    }
  }
};