// script.js
(function() {
  const root = document.documentElement;
  const key = 'tlr-theme';
  const saved = localStorage.getItem(key);
  if (saved === 'light') root.classList.add('light');

  function setTheme(mode) {
    if (mode === 'light') root.classList.add('light');
    else root.classList.remove('light');
    localStorage.setItem(key, mode);
  }

  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-toggle-theme]');
    if (!t) return;
    const next = root.classList.contains('light') ? 'dark' : 'light';
    setTheme(next);
    t.textContent = next === 'light' ? 'الوضع الفاتح' : 'الوضع الداكن';
  });

  // Nav active state
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a').forEach(a => {
    const href = a.getAttribute('href') || '';
    if ((path === '' && href.endsWith('index.html')) || href.endsWith(path)) {
      a.classList.add('active');
    }
  });

  // Animate subtle reveal
  document.querySelectorAll('.card, .brand, .follow-btn, .btn, .badge').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(8px)';
    setTimeout(() => {
      el.style.transition = 'opacity 600ms ease, transform 600ms ease';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 60);
  });
})();