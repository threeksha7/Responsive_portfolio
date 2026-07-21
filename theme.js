// Theme toggle — progressive enhancement.
// The <html data-theme="..."> attribute is already set by the inline
// head script on every page (so there's no flash of the wrong theme).
// This file just wires up the button: flips the attribute, remembers
// the choice, and keeps the icon/label in sync.
(function () {
  var root = document.documentElement;
  var btn = document.getElementById('theme-toggle');
  if (!btn) return;

  var icon = btn.querySelector('.theme-toggle__icon');

  function currentTheme() {
    return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function paint(theme) {
    icon.textContent = theme === 'dark' ? '☀️' : '🌙';
    btn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    btn.setAttribute(
      'aria-label',
      theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
    );
  }

  paint(currentTheme());

  btn.addEventListener('click', function () {
    var next = currentTheme() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    paint(next);
    try {
      localStorage.setItem('theme', next);
    } catch (e) {
      // Storage unavailable (private browsing, etc.) — theme still
      // works for this page view, it just won't persist.
    }
  });
})();
