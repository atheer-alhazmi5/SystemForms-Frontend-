class PageLoader {
  constructor() {
    this.loadingCount = 0;
    this.createLoader();
  }

  createLoader() {
    if (document.getElementById('page-loader')) return;
    
    const loader = document.createElement('div');
    loader.id = 'page-loader';
    loader.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(255,255,255,0.9);
      display: none;
      align-items: center;
      justify-content: center;
      z-index: 9999;
    `;
    loader.innerHTML = `
      <div class="spinner-border text-primary" role="status" style="width: 3rem; height: 3rem;">
        <span class="visually-hidden">جاري التحميل...</span>
      </div>
    `;
    document.body.appendChild(loader);
    this.loader = loader;
  }

  show() {
    this.loadingCount++;
    if (this.loader) {
      this.loader.style.display = 'flex';
    }
  }

  hide() {
    this.loadingCount = Math.max(0, this.loadingCount - 1);
    if (this.loadingCount === 0 && this.loader) {
      this.loader.style.display = 'none';
    }
  }
}

window.PageLoader = PageLoader;
window.Loader = new PageLoader();
