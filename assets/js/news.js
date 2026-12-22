// News panel on the home page. It shows the latest few items; the button opens
// the full list, which scrolls inside a fixed height.
// Keep this file free of front matter, or Jekyll wraps it in the page layout.
(function () {
  var panel = document.querySelector('.news-panel');
  if (!panel) return;

  var list = panel.querySelector('.news-list');
  var toggle = panel.querySelector('.news-toggle');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Highlight the first item of each year
  var lastYear = null;
  list.querySelectorAll('.news-item').forEach(function (item) {
    var year = item.querySelector('.news-date').textContent;
    if (year !== lastYear) item.classList.add('year-divider');
    lastYear = year;
  });

  function setOpen(open, animate) {
    var oldHeight = list.offsetHeight;
    panel.classList.toggle('is-collapsed', !open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Show less' : 'Show more news';
    list.scrollTop = 0;
    if (open) {
      list.tabIndex = 0; // lets the arrow keys scroll the list
    } else {
      list.removeAttribute('tabindex');
    }
    if (animate && list.animate && !reduceMotion.matches) {
      list.animate(
        [{ height: oldHeight + 'px' }, { height: list.offsetHeight + 'px' }],
        { duration: 250, easing: 'ease' }
      );
    }
  }

  toggle.hidden = false;
  setOpen(false, false);
  toggle.addEventListener('click', function () {
    setOpen(panel.classList.contains('is-collapsed'), true);
  });
})();
