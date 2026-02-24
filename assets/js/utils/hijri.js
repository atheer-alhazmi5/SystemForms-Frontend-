class HijriCalendar {
  static toHijri(date = new Date()) {
    try {
      return date.toLocaleDateString('ar-SA', { calendar: 'islamic-umalqura' });
    } catch {
      return date.toLocaleDateString('ar-SA');
    }
  }
}
window.HijriCalendar = HijriCalendar;
