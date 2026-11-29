'use strict';
(function () {
  var saved = null;
  try {
    saved = localStorage.getItem('novacraft-theme');
  } catch (error) {
    saved = null;
  }
  var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.theme = saved === 'dark' || (saved !== 'light' && prefersDark) ? 'dark' : 'light';
})();
