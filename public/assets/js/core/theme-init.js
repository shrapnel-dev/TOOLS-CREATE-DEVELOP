(function () {
  try {
    var raw = localStorage.getItem('sl:settings');
    var settings = raw ? JSON.parse(raw) : {};
    var theme = settings.theme || 'auto';
    if (theme === 'auto') {
      theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    document.documentElement.setAttribute('data-theme', theme);
    if (settings.fontSize) {
      document.documentElement.setAttribute('data-fontsize', settings.fontSize);
    }
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'light');
  }
})();
