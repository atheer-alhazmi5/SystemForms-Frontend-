class MockReports {
  static getAll() {
    return [
      { id: 1, title: 'تقرير الأداء', type: 'monthly', status: 'submitted' }
    ];
  }
}
window.MockReports = MockReports;
