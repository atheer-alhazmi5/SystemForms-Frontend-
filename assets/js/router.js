/**
 * Client-Side Router
 * Handles navigation and route protection
 */

class Router {
  constructor() {
    this.routes = this.defineRoutes();
    this.currentRoute = null;
    this.init();
  }

  /**
   * Define all application routes
   */
  defineRoutes() {
    return {
      // Public routes
      '/pages/login.html': {
        title: 'تسجيل الدخول',
        public: true
      },

      // Protected routes
      '/pages/dashboard.html': {
        title: 'لوحة التحكم',
        roles: [CONFIG.ROLES.SYSTEM_ADMIN, CONFIG.ROLES.UNIT_MANAGER, CONFIG.ROLES.COMMUNICATION_OFFICER]
      },
      '/pages/forms.html': {
        title: 'النماذج الجاهزة',
        roles: 'all'
      },
      '/pages/form-builder.html': {
        title: 'إنشاء نموذج',
        roles: [CONFIG.ROLES.SYSTEM_ADMIN, CONFIG.ROLES.UNIT_MANAGER, CONFIG.ROLES.COMMUNICATION_OFFICER]
      },
      '/pages/form-fill.html': {
        title: 'تعبئة نموذج',
        roles: 'all'
      },
      '/pages/inbox.html': {
        title: 'صندوق الوارد',
        roles: 'all'
      },
      '/pages/outbox.html': {
        title: 'النماذج المنشأة',
        roles: [CONFIG.ROLES.SYSTEM_ADMIN, CONFIG.ROLES.UNIT_MANAGER, CONFIG.ROLES.COMMUNICATION_OFFICER]
      },
      '/pages/notifications.html': {
        title: 'الإشعارات',
        roles: 'all'
      },
      '/pages/approvals.html': {
        title: 'الاعتمادات',
        roles: [CONFIG.ROLES.UNIT_MANAGER]
      },
      '/pages/users.html': {
        title: 'إدارة المستخدمين',
        roles: [CONFIG.ROLES.SYSTEM_ADMIN, CONFIG.ROLES.UNIT_MANAGER]
      },
      '/pages/forms-management.html': {
        title: 'إدارة النماذج',
        roles: [CONFIG.ROLES.SYSTEM_ADMIN]
      }
    };
  }

  /**
   * Initialize router
   */
  init() {
    // Set initial route
    this.currentRoute = window.location.pathname;

    // Handle navigation
    window.addEventListener('popstate', () => {
      this.handleNavigation();
    });

    // Initial navigation check
    this.handleNavigation();
  }

  /**
   * Handle navigation
   */
  async handleNavigation() {
    const path = window.location.pathname;
    const route = this.routes[path];

    // Route not found
    if (!route) {
      this.navigate('/pages/dashboard.html');
      return;
    }

    // Check if route is public
    if (route.public) {
      // If already logged in, redirect to dashboard
      const user = await this.getCurrentUser();
      if (user) {
        this.navigate('/pages/dashboard.html', true);
      }
      return;
    }

    // Protected route - check authentication
    const user = await this.getCurrentUser();
    if (!user) {
      this.navigate('/pages/login.html', true);
      return;
    }

    // Check role permissions
    if (!this.hasAccess(route.roles, user.role)) {
      Toast.error('ليس لديك صلاحية للوصول لهذه الصفحة');
      this.navigate('/pages/dashboard.html', true);
      return;
    }

    // Update page title
    if (route.title) {
      document.title = `${route.title} - ${CONFIG.APP_NAME}`;
    }

    this.currentRoute = path;
  }

  /**
   * Check if user has access to route
   */
  hasAccess(allowedRoles, userRole) {
    if (allowedRoles === 'all') return true;
    if (!allowedRoles || allowedRoles.length === 0) return true;
    return allowedRoles.includes(userRole);
  }

  /**
   * Get current user
   */
  async getCurrentUser() {
    try {
      const userJson = sessionStorage.getItem(CONFIG.USER_KEY);
      if (!userJson) return null;
      return JSON.parse(userJson);
    } catch {
      return null;
    }
  }

  /**
   * Navigate to a new route
   */
  navigate(path, replace = false) {
    if (replace) {
      window.location.replace(path);
    } else {
      window.location.href = path;
    }
  }

  /**
   * Get current route
   */
  getCurrentRoute() {
    return this.currentRoute;
  }
}

// Export for global use
window.Router = Router;
