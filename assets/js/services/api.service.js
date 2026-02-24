/**
 * Core API Service
 */
class ApiService {
  constructor() {
    this.baseURL = CONFIG.API_BASE_URL;
    this.useMockData = CONFIG.USE_MOCK_DATA;
  }

  getHeaders(customHeaders = {}) {
    const headers = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      ...customHeaders
    };

    const token = sessionStorage.getItem(CONFIG.TOKEN_KEY);
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    return headers;
  }

  async handleResponse(response) {
    if (response.status === 204) {
      return null;
    }

    const contentType = response.headers.get('content-type');
    const isJson = contentType && contentType.includes('application/json');

    if (!response.ok) {
      let errorData;
      if (isJson) {
        errorData = await response.json();
      } else {
        errorData = { message: await response.text() };
      }

      const error = new Error(errorData.message || `HTTP ${response.status}`);
      error.status = response.status;
      error.data = errorData;

      if (response.status === 401) {
        window.dispatchEvent(new CustomEvent('session-expired'));
      }

      throw error;
    }

    if (isJson) {
      return await response.json();
    }

    return await response.text();
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      ...options,
      headers: this.getHeaders(options.headers)
    };

    try {
      if (window.Loader) window.Loader.show();
      const response = await fetch(url, config);
      return await this.handleResponse(response);
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    } finally {
      if (window.Loader) window.Loader.hide();
    }
  }

  async get(endpoint, params = {}) {
    const queryString = new URLSearchParams(params).toString();
    const url = queryString ? `${endpoint}?${queryString}` : endpoint;
    return this.request(url, { method: 'GET' });
  }

  async post(endpoint, data = null) {
    return this.request(endpoint, {
      method: 'POST',
      body: data ? JSON.stringify(data) : null
    });
  }

  async put(endpoint, data = null) {
    return this.request(endpoint, {
      method: 'PUT',
      body: data ? JSON.stringify(data) : null
    });
  }

  async delete(endpoint) {
    return this.request(endpoint, { method: 'DELETE' });
  }

  /**
   * Simulate network delay (for mock mode)
   */
  static simulateDelay(ms = 500) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

window.ApiService = new ApiService();

/**
 * Add static method to the constructor as well
 */
ApiService.simulateDelay = function(ms = 500) {
  return new Promise(resolve => setTimeout(resolve, ms));
};
