/**
 * Authentication Service
 * Handles user authentication and session management
 */

class AuthService {
  /**
   * Login user
   */
  static async login(username, password) {
    if (CONFIG.USE_MOCK_DATA) {
      return await this.loginMock(username, password);
    }

    try {
      const response = await ApiService.post(API_ENDPOINTS.AUTH.LOGIN, {
        username,
        password
      });

      // Store token and user
      sessionStorage.setItem(CONFIG.TOKEN_KEY, response.token);
      sessionStorage.setItem(CONFIG.USER_KEY, JSON.stringify(response.user));

      return response;
    } catch (error) {
      throw new Error(error.data?.message || 'فشل تسجيل الدخول');
    }
  }

  /**
   * Mock login (for development)
   */
  static async loginMock(username, password) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));

    // Mock passwords for all users
    const mockPasswords = {
      'admin': 'admin123',
      'atheer': 'password123',
      'rawan': 'password123',
      'nujood': 'password123'
    };

    // Check credentials
    if (!mockPasswords[username] || password !== mockPasswords[username]) {
      throw new Error('اسم المستخدم أو كلمة المرور غير صحيحة');
    }

    // Get user data
    const users = MockUsers.getAll();
    let user = users.find(u => u.username === username);

    // If user not found, create it
    if (!user) {
      throw new Error('اسم المستخدم أو كلمة المرور غير صحيحة');
    }

    // Force activate user if inactive
    if (user.status !== 'Active') {
      user.status = 'Active';
      const allUsers = MockUsers.getAll();
      const userIndex = allUsers.findIndex(u => u.id === user.id);
      if (userIndex >= 0) {
        allUsers[userIndex].status = 'Active';
        localStorage.setItem('system_users', JSON.stringify(allUsers));
      }
    }

    // Generate mock token
    const token = `mock_token_${user.id}_${Date.now()}`;

    // Store in session
    sessionStorage.setItem(CONFIG.TOKEN_KEY, token);
    sessionStorage.setItem(CONFIG.USER_KEY, JSON.stringify(user));

    return {
      user,
      token,
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
    };
  }

  /**
   * Logout user
   */
  static async logout() {
    try {
      if (!CONFIG.USE_MOCK_DATA) {
        await ApiService.post(API_ENDPOINTS.AUTH.LOGOUT);
      }
    } finally {
      // Clear session
      sessionStorage.removeItem(CONFIG.TOKEN_KEY);
      sessionStorage.removeItem(CONFIG.USER_KEY);
      
      // Redirect to login
      window.location.href = '/pages/login.html';
    }
  }

  /**
   * Get current authenticated user
   */
  static async getCurrentUser() {
    try {
      const userJson = sessionStorage.getItem(CONFIG.USER_KEY);
      if (!userJson) return null;

      const user = JSON.parse(userJson);

      // If using real API, verify token
      if (!CONFIG.USE_MOCK_DATA) {
        const verifiedUser = await ApiService.get(API_ENDPOINTS.AUTH.ME);
        sessionStorage.setItem(CONFIG.USER_KEY, JSON.stringify(verifiedUser));
        return verifiedUser;
      }

      return user;
    } catch (error) {
      console.error('Get current user failed:', error);
      this.logout();
      return null;
    }
  }

  /**
   * Check if user is authenticated
   */
  static isAuthenticated() {
    return !!sessionStorage.getItem(CONFIG.TOKEN_KEY);
  }

  /**
   * Get stored token
   */
  static getToken() {
    return sessionStorage.getItem(CONFIG.TOKEN_KEY);
  }

  /**
   * Refresh token
   */
  static async refreshToken() {
    if (CONFIG.USE_MOCK_DATA) {
      // Mock refresh
      const user = await this.getCurrentUser();
      if (user) {
        const token = `mock_token_${user.id}_${Date.now()}`;
        sessionStorage.setItem(CONFIG.TOKEN_KEY, token);
        return { token };
      }
      throw new Error('No user found');
    }

    try {
      const response = await ApiService.post(API_ENDPOINTS.AUTH.REFRESH);
      sessionStorage.setItem(CONFIG.TOKEN_KEY, response.token);
      return response;
    } catch (error) {
      this.logout();
      throw error;
    }
  }
}

// Export globally
window.AuthService = AuthService;
