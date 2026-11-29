'use strict';
(() => {
  const root = document.documentElement;
  const key = 'novacraft-theme';
  const media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  const buttons = () => [...document.querySelectorAll('[data-theme-toggle]')];

  function savedTheme() {
    try {
      const value = localStorage.getItem(key);
      return value === 'dark' || value === 'light' ? value : null;
    } catch (error) {
      return null;
    }
  }

  function apply(theme) {
    root.dataset.theme = theme;
    const next = theme === 'dark' ? 'light' : 'dark';
    const nextLabel = theme === 'dark' ? 'Light mode' : 'Dark mode';
    buttons().forEach(button => {
      button.dataset.mode = theme;
      button.setAttribute('aria-label', `Switch to ${next} theme`);
      button.setAttribute('aria-pressed', String(theme === 'dark'));
      button.title = `Switch to ${next} theme`;
      const label = button.querySelector('[data-theme-label]');
      if (label) label.textContent = nextLabel;
    });
    if (!document.body.classList.contains('demo')) {
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.content = theme === 'dark' ? '#151419' : '#f7f5ef';
    }
  }

  apply(root.dataset.theme || (media && media.matches ? 'dark' : 'light'));

  document.addEventListener('click', event => {
    const button = event.target.closest('[data-theme-toggle]');
    if (!button) return;
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem(key, next);
    } catch (error) {
      root.dataset.theme = next;
    }
    apply(next);
  });

  if (media) {
    const onSystemChange = event => {
      if (!savedTheme()) apply(event.matches ? 'dark' : 'light');
    };
    if (media.addEventListener) media.addEventListener('change', onSystemChange);
    else if (media.addListener) media.addListener(onSystemChange);
  }
})();
