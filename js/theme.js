/* theme.js: light or dark theme. Loaded in the head so the page does not flash. */
(function (root) {
  'use strict';
  var KEY = 'portfolio.theme.v1';
  var current = 'dark';
  try {
    var saved = root.localStorage.getItem(KEY);
    if (saved === 'light' || saved === 'dark') { current = saved; }
  } catch (e) { /* storage blocked: stay with dark */ }
  root.document.documentElement.setAttribute('data-theme', current);
  root.Portfolio = root.Portfolio || {};
  root.Portfolio.theme = {
    get: function () { return current; },
    set: function (value) {
      current = value === 'light' ? 'light' : 'dark';
      root.document.documentElement.setAttribute('data-theme', current);
      try { root.localStorage.setItem(KEY, current); } catch (e) { /* ignore */ }
    }
  };
})(window);
