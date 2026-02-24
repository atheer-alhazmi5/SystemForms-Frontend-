class CategoriesService {
  static async getAll() {
    if (CONFIG.USE_MOCK_DATA) {
      await ApiService.simulateDelay(400);
      const stored = localStorage.getItem('form_categories');
      return stored ? JSON.parse(stored) : [
        { id: 1, name: 'إداري', createdAt: new Date().toISOString() },
        { id: 2, name: 'مالي', createdAt: new Date().toISOString() },
        { id: 3, name: 'تقني', createdAt: new Date().toISOString() }
      ];
    }
    return await ApiService.get(API_ENDPOINTS.CATEGORIES.LIST);
  }

  static async create(name) {
    if (CONFIG.USE_MOCK_DATA) {
      await ApiService.simulateDelay(500);
      const categories = await this.getAll();
      const newCategory = {
        id: Math.max(...categories.map(c => c.id), 0) + 1,
        name,
        createdAt: new Date().toISOString()
      };
      categories.push(newCategory);
      localStorage.setItem('form_categories', JSON.stringify(categories));
      return newCategory;
    }
    return await ApiService.post(API_ENDPOINTS.CATEGORIES.CREATE, { name });
  }

  static async delete(id) {
    if (CONFIG.USE_MOCK_DATA) {
      await ApiService.simulateDelay(400);
      const categories = await this.getAll();
      const filtered = categories.filter(c => c.id !== parseInt(id));
      localStorage.setItem('form_categories', JSON.stringify(filtered));
      return true;
    }
    return await ApiService.delete(API_ENDPOINTS.CATEGORIES.DELETE(id));
  }
}
window.CategoriesService = CategoriesService;
