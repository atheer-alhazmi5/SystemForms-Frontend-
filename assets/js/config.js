/**
 * Application Configuration
 * Centralized configuration for API endpoints and app settings
 */

const CONFIG = {
  // API Configuration
  API_BASE_URL: (typeof window !== 'undefined' && window.location.port === '8080') ? 'https://localhost:7001/api' : '/api',
  USE_MOCK_DATA: true, // true = بيانات وهمية | false = اتصال بـ Backend حقيقي
  
  // App Settings
  APP_NAME: 'نظام إدارة النماذج وسير الإجراءات',
  APP_VERSION: '1.0.0',
  
  // Session Configuration
  TOKEN_KEY: 'auth_token',
  USER_KEY: 'current_user',
  TOKEN_EXPIRY_HOURS: 24,
  
  // Pagination
  DEFAULT_PAGE_SIZE: 10,
  MAX_PAGE_SIZE: 100,
  
  // File Upload
  MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB
  ALLOWED_FILE_TYPES: ['application/pdf'],
  
  // Polling Configuration (for realtime updates)
  POLLING_INTERVAL: 30000, // 30 seconds
  
  // Islamic Calendar
  USE_HIJRI_CALENDAR: true,
  
  // Colors (matching the design)
  COLORS: {
    PRIMARY: '#006341',
    PRIMARY_DARK: '#004D30',
    PRIMARY_LIGHT: '#E8F5F0',
    GOLD: '#B8860B',
    SUCCESS: '#28A745',
    DANGER: '#DC3545',
    WARNING: '#FFC107',
    INFO: '#17A2B8'
  },
  
  // Roles
  ROLES: {
    SYSTEM_ADMIN: 'SystemAdmin',
    UNIT_MANAGER: 'UnitManager',
    COMMUNICATION_OFFICER: 'CommunicationOfficer',
    STAFF: 'Staff'
  },
  
  // Account Status
  ACCOUNT_STATUS: {
    ACTIVE: 'Active',
    INACTIVE: 'Inactive',
    PENDING: 'Pending'
  },
  
  // Form Status
  FORM_STATUS: {
    ACTIVE: 'قائم',
    EXPIRED: 'منتهي',
    UNDER_REVIEW: 'قيد المراجعة'
  },
  
  // Form Types
  FORM_TYPES: {
    READY_MADE: 'ready_made',
    PUBLISHED: 'published',
    PENDING_APPROVAL: 'pending_approval'
  },
  
  // Notification Types
  NOTIFICATION_TYPES: {
    FORM_SENT: 'form_sent',
    FORM_REPLY: 'form_reply',
    APPROVAL_REQUEST: 'approval_request',
    FORM_APPROVED: 'form_approved',
    FORM_REJECTED: 'form_rejected'
  }
};

// API Endpoints
const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    ME: '/auth/me',
    REFRESH: '/auth/refresh'
  },
  
  USERS: {
    LIST: '/users',
    MY_DEPARTMENT: '/users/my-department',
    GET_BY_ID: (id) => `/users/${id}`,
    CREATE: '/users',
    UPDATE: (id) => `/users/${id}`,
    DELETE: (id) => `/users/${id}`,
    ACTIVATE: (id) => `/users/${id}/activate`,
    DEACTIVATE: (id) => `/users/${id}/deactivate`
  },
  
  DEPARTMENTS: {
    LIST: '/departments',
    GET_BY_ID: (id) => `/departments/${id}`,
    CREATE: '/departments',
    UPDATE: (id) => `/departments/${id}`,
    DELETE: (id) => `/departments/${id}`
  },
  
  FORMS: {
    LIST: '/forms',
    GET_BY_ID: (id) => `/forms/${id}`,
    CREATE: '/forms',
    UPDATE: (id) => `/forms/${id}`,
    DELETE: (id) => `/forms/${id}`,
    PIN: (id) => `/forms/${id}/pin`,
    UNPIN: (id) => `/forms/${id}/unpin`,
    READY_MADE: '/forms/ready-made'
  },
  
  CATEGORIES: {
    LIST: '/form-categories',
    GET_BY_ID: (id) => `/form-categories/${id}`,
    CREATE: '/form-categories',
    UPDATE: (id) => `/form-categories/${id}`,
    DELETE: (id) => `/form-categories/${id}`
  },
  
  SENT_FORMS: {
    LIST: '/sent-forms',
    GET_BY_ID: (id) => `/sent-forms/${id}`,
    REPLIES: (id) => `/sent-forms/${id}/replies`
  },
  
  RECEIVED_FORMS: {
    LIST: '/received-forms',
    GET_BY_ID: (id) => `/received-forms/${id}`,
    REPLY: (id) => `/received-forms/${id}/reply`,
    MARK_READ: (id) => `/received-forms/${id}/read`
  },
  
  REPLIES: {
    LIST: '/replies',
    GET_BY_ID: (id) => `/replies/${id}`,
    BY_FORM: (formId) => `/replies/form/${formId}`
  },
  
  NOTIFICATIONS: {
    LIST: '/notifications',
    UNREAD_COUNT: '/notifications/unread-count',
    MARK_READ: (id) => `/notifications/${id}/read`,
    MARK_ALL_READ: '/notifications/read-all',
    DELETE: (id) => `/notifications/${id}`
  }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { CONFIG, API_ENDPOINTS };
}
