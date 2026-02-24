class MockNotifications {
  static getAll() {
    return [
      { id: 1, title: 'نموذج جديد', message: 'تم إرسال نموذج جديد', isRead: false }
    ];
  }
}
window.MockNotifications = MockNotifications;
