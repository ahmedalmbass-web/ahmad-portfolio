(() => {
  const root = document.documentElement;
  const languageButton = document.getElementById('offersLanguage');
  const themeButton = document.getElementById('offersTheme');
  const themeIcon = document.getElementById('offersThemeIcon');

  function getStored(key, fallback) {
    try { return localStorage.getItem(key) || fallback; }
    catch { return fallback; }
  }
  function setStored(key, value) {
    try { localStorage.setItem(key, value); } catch (_) {}
  }
  function applyLanguage(language) {
    const lang = language === 'en' ? 'en' : 'ar';
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-ar][data-en]').forEach((element) => {
      element.textContent = element.dataset[lang === 'ar' ? 'ar' : 'en'];
    });
    if (languageButton) {
      languageButton.textContent = lang === 'ar' ? 'EN' : 'ع';
      languageButton.setAttribute('aria-label', lang === 'ar' ? 'Switch to Arabic' : 'التبديل إلى الإنجليزية');
    }
    document.title = lang === 'ar' ? 'عروض الخدمات | أحمد' : 'Service Offers | Ahmad';
    setStored('ahmad-portfolio-language', lang);
  }
  function applyTheme(theme) {
    const selected = theme === 'light' ? 'light' : 'dark';
    root.setAttribute('data-theme', selected);
    if (themeIcon) themeIcon.textContent = selected === 'dark' ? '☼' : '☾';
    setStored('ahmad-portfolio-theme', selected);
  }

  applyLanguage(getStored('ahmad-portfolio-language', 'ar'));
  applyTheme(getStored('ahmad-portfolio-theme', 'dark'));
  languageButton?.addEventListener('click', () => applyLanguage(root.lang === 'ar' ? 'en' : 'ar'));
  themeButton?.addEventListener('click', () => applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'));
})();
