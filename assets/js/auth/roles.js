class RolesHelper {
  static isAdmin(user) {
    return user?.role === CONFIG.ROLES.SYSTEM_ADMIN;
  }
  
  static getRoleLabel(role) {
    const labels = {
      'SystemAdmin': 'مدير النظام',
      'UnitManager': 'مدير الوحدة',
      'CommunicationOfficer': 'ضابط اتصال',
      'Staff': 'موظف'
    };
    return labels[role] || role;
  }
}
window.RolesHelper = RolesHelper;
