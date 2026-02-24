/**
 * Forms Service
 * Handles all form-related operations
 */

class FormsService {
  /**
   * Get all forms
   */
  static async getAllForms() {
    if (CONFIG.USE_MOCK_DATA) {
      await ApiService.simulateDelay(600);
      return MockForms.getAll();
    }

    return await ApiService.get(API_ENDPOINTS.FORMS.LIST);
  }

  /**
   * Get ready-made forms (max 3)
   */
  static async getReadyMadeForms() {
    if (CONFIG.USE_MOCK_DATA) {
      await ApiService.simulateDelay(500);
      return MockForms.getReadyMade();
    }

    return await ApiService.get(API_ENDPOINTS.FORMS.READY_MADE);
  }

  /**
   * Get form by ID
   */
  static async getFormById(id) {
    if (CONFIG.USE_MOCK_DATA) {
      await ApiService.simulateDelay(300);
      const form = MockForms.getById(id);
      if (!form) {
        throw new Error('النموذج غير موجود');
      }
      return form;
    }

    return await ApiService.get(API_ENDPOINTS.FORMS.GET_BY_ID(id));
  }

  /**
   * Create new form
   */
  static async createForm(formData) {
    if (CONFIG.USE_MOCK_DATA) {
      await ApiService.simulateDelay(700);
      
      const forms = MockForms.getAll();
      const currentUser = JSON.parse(sessionStorage.getItem(CONFIG.USER_KEY));
      
      const newForm = {
        id: Date.now(),
        ...formData,
        createdBy: currentUser.id,
        createdByName: currentUser.fullName,
        createdByDepartmentId: currentUser.departmentId,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      forms.push(newForm);
      localStorage.setItem('system_forms', JSON.stringify(forms));
      
      return newForm;
    }

    return await ApiService.post(API_ENDPOINTS.FORMS.CREATE, formData);
  }

  /**
   * Update form
   */
  static async updateForm(id, updates) {
    if (CONFIG.USE_MOCK_DATA) {
      await ApiService.simulateDelay(500);
      
      const forms = MockForms.getAll();
      const index = forms.findIndex(f => f.id === parseInt(id));
      
      if (index === -1) {
        throw new Error('النموذج غير موجود');
      }
      
      forms[index] = {
        ...forms[index],
        ...updates,
        updatedAt: new Date().toISOString()
      };
      
      localStorage.setItem('system_forms', JSON.stringify(forms));
      return forms[index];
    }

    return await ApiService.put(API_ENDPOINTS.FORMS.UPDATE(id), updates);
  }

  /**
   * Delete form
   */
  static async deleteForm(id) {
    if (CONFIG.USE_MOCK_DATA) {
      await ApiService.simulateDelay(400);
      
      const forms = MockForms.getAll();
      const filtered = forms.filter(f => f.id !== parseInt(id));
      
      localStorage.setItem('system_forms', JSON.stringify(filtered));
      return true;
    }

    return await ApiService.delete(API_ENDPOINTS.FORMS.DELETE(id));
  }

  /**
   * Pin form as ready-made (Admin only)
   */
  static async pinForm(id) {
    if (CONFIG.USE_MOCK_DATA) {
      await ApiService.simulateDelay(500);
      
      const forms = MockForms.getAll();
      const readyMadeCount = forms.filter(f => f.isReadyMade).length;
      
      if (readyMadeCount >= 3) {
        throw new Error('لا يمكن تثبيت أكثر من 3 نماذج جاهزة');
      }
      
      const index = forms.findIndex(f => f.id === parseInt(id));
      if (index === -1) {
        throw new Error('النموذج غير موجود');
      }
      
      forms[index].isReadyMade = true;
      forms[index].type = CONFIG.FORM_TYPES.READY_MADE;
      
      localStorage.setItem('system_forms', JSON.stringify(forms));
      return forms[index];
    }

    return await ApiService.post(API_ENDPOINTS.FORMS.PIN(id));
  }

  /**
   * Unpin ready-made form
   */
  static async unpinForm(id) {
    if (CONFIG.USE_MOCK_DATA) {
      await ApiService.simulateDelay(500);
      
      const forms = MockForms.getAll();
      const index = forms.findIndex(f => f.id === parseInt(id));
      
      if (index === -1) {
        throw new Error('النموذج غير موجود');
      }
      
      forms[index].isReadyMade = false;
      forms[index].type = CONFIG.FORM_TYPES.PUBLISHED;
      
      localStorage.setItem('system_forms', JSON.stringify(forms));
      return forms[index];
    }

    return await ApiService.post(API_ENDPOINTS.FORMS.UNPIN(id));
  }

  /**
   * Calculate form status based on dates
   */
  static calculateFormStatus(startDate, endDate) {
    if (!startDate || !endDate) {
      return CONFIG.FORM_STATUS.ACTIVE;
    }

    const now = new Date();
    const start = new Date(startDate);
    const end = new Date(endDate);

    if (now < start) {
      return CONFIG.FORM_STATUS.ACTIVE;
    }

    if (now > end) {
      return CONFIG.FORM_STATUS.EXPIRED;
    }

    return CONFIG.FORM_STATUS.ACTIVE;
  }
}

window.FormsService = FormsService;
