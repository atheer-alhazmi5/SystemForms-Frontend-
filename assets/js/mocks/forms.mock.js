class MockForms {
  static getAll() {
    const stored = localStorage.getItem('system_forms');
    if (stored) return JSON.parse(stored);
    
    const forms = [
      { id: 1, name: 'نموذج طلب إجازة', type: 'ready_made', isReadyMade: true },
      { id: 2, name: 'نموذج انتداب', type: 'ready_made', isReadyMade: true },
      { id: 3, name: 'تقرير دوري', type: 'ready_made', isReadyMade: true }
    ];
    
    localStorage.setItem('system_forms', JSON.stringify(forms));
    return forms;
  }
  
  static getById(id) {
    return this.getAll().find(f => f.id === parseInt(id));
  }
}
window.MockForms = MockForms;
