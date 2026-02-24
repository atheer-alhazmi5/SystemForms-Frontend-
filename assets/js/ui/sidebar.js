class Sidebar {
  constructor(user) {
    this.user = user;
  }

  getMenuItems() {
    const role = this.user.role;
    const items = [];

    if (role !== 'Staff') {
      items.push({
        icon: 'bi-speedometer2',
        text: 'لوحة التحكم',
        href: '/pages/dashboard.html'
      });
    }

    items.push({
      icon: 'bi-file-earmark-text',
      text: 'النماذج الجاهزة',
      href: '/pages/forms.html'
    });

    items.push({
      icon: 'bi-inbox',
      text: 'صندوق الوارد',
      href: '/pages/inbox.html'
    });

    if (role !== 'Staff') {
      items.push({
        icon: 'bi-send',
        text: 'النماذج المنشأة',
        href: '/pages/outbox.html'
      });
    }

    return items;
  }

  render() {
    const items = this.getMenuItems();
    const currentPath = window.location.pathname;

    return `
      <div class="gov-sidebar d-flex flex-column h-100 bg-primary text-white" style="width: 280px;">
        <div class="gov-sidebar-header p-3 border-bottom border-white border-opacity-25">
          <h5 class="text-center text-white">نظام إدارة النماذج</h5>
        </div>
        
        <nav class="flex-grow-1 overflow-auto p-2">
          <ul class="nav nav-pills flex-column">
            ${items.map(item => `
              <li class="nav-item mb-1">
                <a href="${item.href}" 
                   class="nav-link text-white ${currentPath === item.href ? 'active' : ''}"
                   style="text-align: right;">
                  <i class="bi ${item.icon} me-2"></i>
                  ${item.text}
                </a>
              </li>
            `).join('')}
          </ul>
        </nav>

        <div class="gov-sidebar-footer p-3 border-top border-white border-opacity-25">
          <button onclick="AuthService.logout()" class="btn btn-outline-light w-100">
            <i class="bi bi-box-arrow-right me-2"></i>
            تسجيل الخروج
          </button>
        </div>
      </div>
    `;
  }
}

window.Sidebar = Sidebar;
