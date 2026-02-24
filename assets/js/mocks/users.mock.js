/**
 * Mock Users Data
 */
class MockUsers {
  static getAll() {
    const stored = localStorage.getItem('system_users');
    if (stored) {
      return JSON.parse(stored);
    }

    const defaultUsers = [
      {
        id: 1,
        username: 'admin',
        email: 'admin@madinah.gov.sa',
        firstName: 'ماجد',
        lastName: 'الحسيني',
        fullName: 'ماجد مرزوق لاحق الحسيني',
        role: 'SystemAdmin',
        roleLabel: 'مدير النظام',
        departmentId: 1,
        department: { id: 1, name: 'إدارة تقنية المعلومات' },
        status: 'Active',
        createdAt: '2024-01-01T00:00:00Z',
        lastLoginAt: new Date().toISOString()
      },
      {
        id: 2,
        username: 'atheer',
        email: 'atheer@madinah.gov.sa',
        fullName: 'أثير الحازمي',
        role: 'UnitManager',
        roleLabel: 'مدير الوحدة التنظيمية',
        departmentId: 1,
        department: { id: 1, name: 'إدارة تقنية المعلومات' },
        status: 'Active',
        createdAt: '2024-01-01T00:00:00Z'
      },
      {
        id: 3,
        username: 'rawan',
        email: 'rawan@madinah.gov.sa',
        fullName: 'روان التميمي',
        role: 'CommunicationOfficer',
        roleLabel: 'ضابط اتصال',
        departmentId: 1,
        department: { id: 1, name: 'إدارة تقنية المعلومات' },
        status: 'Active',
        createdAt: '2024-01-01T00:00:00Z'
      },
      {
        id: 4,
        username: 'nujood',
        email: 'nujood@madinah.gov.sa',
        fullName: 'نجود الرشيدي',
        role: 'Staff',
        roleLabel: 'موظف',
        departmentId: 1,
        department: { id: 1, name: 'إدارة تقنية المعلومات' },
        status: 'Active',
        createdAt: '2024-01-01T00:00:00Z'
      }
    ];

    localStorage.setItem('system_users', JSON.stringify(defaultUsers));
    return defaultUsers;
  }

  static getById(id) {
    return this.getAll().find(u => u.id === parseInt(id));
  }

  static getByUsername(username) {
    return this.getAll().find(u => u.username === username);
  }

  static getByDepartment(departmentId) {
    return this.getAll().filter(u => u.departmentId === parseInt(departmentId));
  }

  static updateStatus(userId, status) {
    const users = this.getAll();
    const index = users.findIndex(u => u.id === parseInt(userId));
    if (index >= 0) {
      users[index].status = status;
      localStorage.setItem('system_users', JSON.stringify(users));
      return users[index];
    }
    return null;
  }
}

window.MockUsers = MockUsers;
