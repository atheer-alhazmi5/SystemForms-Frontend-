/**
 * Users Service
 * Handles all user management operations
 */

class UsersService {
  /**
   * Get users in my department
   */
  static async getMyDepartmentUsers() {
    if (CONFIG.USE_MOCK_DATA) {
      await ApiService.simulateDelay(600);
      const currentUser = JSON.parse(sessionStorage.getItem(CONFIG.USER_KEY));
      return MockUsers.getByDepartment(currentUser.departmentId);
    }

    return await ApiService.get(API_ENDPOINTS.USERS.MY_DEPARTMENT);
  }

  /**
   * Get user by ID
   */
  static async getUserById(id) {
    if (CONFIG.USE_MOCK_DATA) {
      await ApiService.simulateDelay(300);
      const user = MockUsers.getById(id);
      if (!user) {
        throw new Error('المستخدم غير موجود');
      }
      return user;
    }

    return await ApiService.get(API_ENDPOINTS.USERS.GET_BY_ID(id));
  }

  /**
   * Create new user
   */
  static async createUser(userData) {
    if (CONFIG.USE_MOCK_DATA) {
      await ApiService.simulateDelay(700);
      
      const users = MockUsers.getAll();
      const newUser = {
        id: Math.max(...users.map(u => u.id)) + 1,
        ...userData,
        status: CONFIG.ACCOUNT_STATUS.INACTIVE,
        createdAt: new Date().toISOString()
      };
      
      users.push(newUser);
      localStorage.setItem('system_users', JSON.stringify(users));
      
      return newUser;
    }

    return await ApiService.post(API_ENDPOINTS.USERS.CREATE, userData);
  }

  /**
   * Update user
   */
  static async updateUser(id, updates) {
    if (CONFIG.USE_MOCK_DATA) {
      await ApiService.simulateDelay(500);
      
      const users = MockUsers.getAll();
      const index = users.findIndex(u => u.id === parseInt(id));
      
      if (index === -1) {
        throw new Error('المستخدم غير موجود');
      }
      
      users[index] = {
        ...users[index],
        ...updates,
        updatedAt: new Date().toISOString()
      };
      
      localStorage.setItem('system_users', JSON.stringify(users));
      return users[index];
    }

    return await ApiService.put(API_ENDPOINTS.USERS.UPDATE(id), updates);
  }

  /**
   * Activate user
   */
  static async activateUser(id) {
    if (CONFIG.USE_MOCK_DATA) {
      await ApiService.simulateDelay(500);
      return MockUsers.updateStatus(id, CONFIG.ACCOUNT_STATUS.ACTIVE);
    }

    return await ApiService.post(API_ENDPOINTS.USERS.ACTIVATE(id));
  }

  /**
   * Deactivate user
   */
  static async deactivateUser(id) {
    if (CONFIG.USE_MOCK_DATA) {
      await ApiService.simulateDelay(500);
      return MockUsers.updateStatus(id, CONFIG.ACCOUNT_STATUS.INACTIVE);
    }

    return await ApiService.post(API_ENDPOINTS.USERS.DEACTIVATE(id));
  }

  /**
   * Delete user
   */
  static async deleteUser(id) {
    if (CONFIG.USE_MOCK_DATA) {
      await ApiService.simulateDelay(400);
      
      const users = MockUsers.getAll();
      const filtered = users.filter(u => u.id !== parseInt(id));
      
      if (filtered.length === users.length) {
        throw new Error('المستخدم غير موجود');
      }
      
      localStorage.setItem('system_users', JSON.stringify(filtered));
      return true;
    }

    return await ApiService.delete(API_ENDPOINTS.USERS.DELETE(id));
  }
}

window.UsersService = UsersService;
