/* "From the Substack" squares on the Book Club page.
   Reads assets/data/substack.json (kept up to date by a GitHub Action)
   and shows the section only when there are posts. */
(function () {
  var section = document.getElementById('posts');
  if (!section || !window.fetch) return;
  var grid = section.querySelector('.feed__grid');
  var fmt = window.Intl ? new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }) : null;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  fetch(section.getAttribute('data-feed'), { cache: 'no-cache' })
    .then(function (r) { return r.ok ? r.json() : { posts: [] }; })
    .then(function (data) {
      var posts = (data.posts || []).filter(function (p) { return p.title && /^https:\/\//.test(p.url); });
      if (!posts.length) return;
      posts.forEach(function (p) {
        var a = el('a', 'feed-card' + (p.image ? ' feed-card--image' : ''));
        a.href = p.url; a.target = '_blank'; a.rel = 'noopener';
        if (p.image && /^https:\/\//.test(p.image)) {
          var img = el('img', 'feed-card__img'); img.src = p.image; img.alt = ''; img.loading = 'lazy';
          img.onerror = function () { img.remove(); a.classList.remove('feed-card--image'); };
          a.appendChild(img);
        }
        var body = el('div', 'feed-card__body');
        if (p.date && fmt) body.appendChild(el('p', 'feed-card__date', fmt.format(new Date(p.date + 'T00:00:00Z'))));
        body.appendChild(el('h3', 'feed-card__title', p.title));
        if (p.excerpt) body.appendChild(el('p', 'feed-card__excerpt', p.excerpt));
        body.appendChild(el('span', 'feed-card__more', 'Read on Substack →'));
        a.appendChild(body);
        grid.appendChild(a);
      });
      section.hidden = false;
    })
    .catch(function () {});
})();
