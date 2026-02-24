class ValidationHelper {
  static isRequired(value) {
    return value && value.toString().trim().length > 0;
  }
  
  static isEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }
}
window.ValidationHelper = ValidationHelper;
