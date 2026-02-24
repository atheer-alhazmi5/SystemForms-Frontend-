class ModalComponent {
  constructor(options = {}) {
    this.title = options.title || '';
    this.body = options.body || '';
    this.modalId = `modal-${Date.now()}`;
  }
  
  show() {
    const modalHTML = `
      <div class="modal fade" id="${this.modalId}" tabindex="-1" dir="rtl">
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">${this.title}</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div class="modal-body">${this.body}</div>
          </div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    const modal = new bootstrap.Modal(document.getElementById(this.modalId));
    modal.show();
    return modal;
  }
}
window.ModalComponent = ModalComponent;
