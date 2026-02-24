class Header {
  constructor(user) {
    this.user = user;
  }

  getRoleLabel() {
    const labels = {
      'SystemAdmin': 'مدير النظام',
      'UnitManager': 'مدير الوحدة التنظيمية',
      'CommunicationOfficer': 'ضابط اتصال',
      'Staff': 'موظف'
    };
    return labels[this.user.role] || this.user.role;
  }

  render() {
    return `
      <header class="gov-header bg-white border-bottom shadow-sm">
        <div class="container-fluid">
          <div class="row align-items-center py-3">
            <div class="col-md-6">
              <h4 class="mb-0 text-primary" dir="rtl">${document.title.split(' - ')[0] || 'لوحة التحكم'}</h4>
            </div>
            <div class="col-md-6 text-end" dir="rtl">
              <div class="d-flex align-items-center justify-content-end gap-3">
                <div>
                  <div class="fw-bold">${this.user.fullName}</div>
                  <small class="text-muted">${this.getRoleLabel()}</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
    `;
  }
}

window.Header = Header;
