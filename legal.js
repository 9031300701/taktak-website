// Opened from inside the TakTakChat app (?app=1): hide the website header so the page
// looks like part of the app, and keep ?app=1 on links between policy pages.
(function () {
  if (!/[?&]app=1/.test(location.search)) return;
  document.documentElement.classList.add('inapp');
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('a[href]').forEach(function (a) {
      var h = a.getAttribute('href');
      if (/^(https?:|mailto:|#)/.test(h) || !/\.html/.test(h)) return;
      var p = h.split('#');
      a.setAttribute('href', p[0] + (p[0].indexOf('?') < 0 ? '?app=1' : '&app=1') + (p[1] ? '#' + p[1] : ''));
    });
  });
})();
