// Light / dark toggle. The <head> of each page sets html.light before first
// paint; this wires up the button and remembers the choice in localStorage.
(function () {
  var root = document.documentElement;
  var SUN = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1"/></svg>';
  var MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z"/></svg>';
  function render(btn) {
    var light = root.classList.contains('light');
    btn.innerHTML = light ? MOON : SUN;
    btn.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
    btn.title = btn.getAttribute('aria-label');
  }
  document.querySelectorAll('.theme-toggle').forEach(function (btn) {
    render(btn);
    btn.addEventListener('click', function () {
      var light = root.classList.toggle('light');
      try { localStorage.setItem('theme', light ? 'light' : 'dark'); } catch (e) {}
      document.querySelectorAll('.theme-toggle').forEach(render);
    });
  });
})();
