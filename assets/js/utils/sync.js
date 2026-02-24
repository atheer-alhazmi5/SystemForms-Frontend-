class SyncManager {
  constructor() {
    this.channels = {};
  }
  
  broadcast(channelName, message) {
    window.dispatchEvent(new CustomEvent('sync', { detail: { channel: channelName, data: message } }));
  }
}
window.SyncManager = new SyncManager();
