/**
 * Departments Service
 */
class DepartmentsService {
  static async getAll() {
    if (CONFIG.USE_MOCK_DATA) {
      await ApiService.simulateDelay(400);
      const stored = localStorage.getItem('departments');
      if (stored) return JSON.parse(stored);
      
      const departments = [
        { id: 1, name: 'إدارة تقنية المعلومات', description: 'الإدارة المسؤولة عن تقنية المعلومات والتحول الرقمي' },
        { id: 2, name: 'إدارة الموارد البشرية', description: 'الإدارة المسؤولة عن شؤون الموظفين' },
        { id: 3, name: 'الإدارة المالية', description: 'الإدارة المسؤولة عن الشؤون المالية والميزانية' }
      ];
      
      localStorage.setItem('departments', JSON.stringify(departments));
      return departments;
    }
    return await ApiService.get(API_ENDPOINTS.DEPARTMENTS.LIST);
  }

  static async getById(id) {
    if (CONFIG.USE_MOCK_DATA) {
      await ApiService.simulateDelay(300);
      const departments = await this.getAll();
      return departments.find(d => d.id === parseInt(id));
    }
    return await ApiService.get(API_ENDPOINTS.DEPARTMENTS.GET_BY_ID(id));
  }
}

window.DepartmentsService = DepartmentsService;
