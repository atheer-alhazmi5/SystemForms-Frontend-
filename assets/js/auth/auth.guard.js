class AuthGuard {
  static async check() {
    const token = sessionStorage.getItem(CONFIG.TOKEN_KEY);
    if (!token) {
      window.location.href = '/pages/login.html';
      return false;
    }
    return true;
  }
}
window.AuthGuard = AuthGuard;
