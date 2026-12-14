/* Mobile menu + the rotating CREATE headline (homepage only). */
(function () {
  var nav = document.getElementById('nav');
  if (nav) {
    var btn = nav.querySelector('.menu-btn');
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    nav.querySelectorAll('ul a').forEach(function (a) {
      a.addEventListener('click', function () { nav.classList.remove('open'); btn.setAttribute('aria-expanded', false); });
    });
  }

  var el = document.querySelector('.rotator__word');
  if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var words = ['counselling', 'space', 'safety', 'connections', 'belonging', 'wholeness', 'curiosity',
               'conversations', 'possibilities', 'opportunities', 'solutions', 'art', 'beauty'];
  var HOLD_TITLE = 4200, HOLD_WORD = 1300, FADE = 450, i = 0;
  function next() {
    el.classList.add('is-out');
    setTimeout(function () {
      i = (i + 1) % words.length;
      el.textContent = words[i];
      el.classList.remove('is-out');
      setTimeout(next, i === 0 ? HOLD_TITLE : HOLD_WORD);
    }, FADE);
  }
  setTimeout(next, HOLD_TITLE);
})();
