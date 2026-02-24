class MainLayout {
  constructor(user) {
    this.user = user;
    this.sidebar = new Sidebar(user);
    this.header = new Header(user);
  }

  render(container) {
    container.innerHTML = `
      <div class="gov-app-wrapper d-flex vh-100">
        ${this.sidebar.render()}
        <div class="flex-grow-1 d-flex flex-column overflow-hidden">
          ${this.header.render()}
          <main class="flex-grow-1 overflow-auto p-4 bg-light" id="main-content">
            <!-- Page content -->
          </main>
        </div>
      </div>
    `;
  }
}

window.MainLayout = MainLayout;
