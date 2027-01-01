/* Reading TOC: a small left-hand outline built from h2/h3 of the article. No dependencies. */
(function() {
  var content = document.querySelector('.article__content');
  if (!content) return;
  /* posts whose sections are h1 (and subsections h2) get numbered at h1 instead */
  var topTag = content.querySelector('h1[id]') ? 'H1' : 'H2';
  var subTag = topTag === 'H1' ? 'H2' : 'H3';
  if (topTag === 'H1') content.classList.add('sections-h1');
  var heads = [].slice.call(content.querySelectorAll(topTag.toLowerCase() + '[id], ' + subTag.toLowerCase() + '[id]'));
  if (heads.length < 3) return;

  var nav = document.createElement('nav');
  nav.className = 'reading-toc d-print-none';
  nav.setAttribute('aria-label', '文章目录');
  var html = '<div class="reading-toc__title">目录</div><ul>';
  var n = 0, links = [];
  heads.forEach(function(h) {
    var clone = h.cloneNode(true);
    var a = clone.querySelector('.anchor');
    if (a) a.parentNode.removeChild(a);
    var text = clone.textContent.replace(/\s+/g, ' ').trim();
    var isH2 = h.tagName === topTag;
    if (isH2) n++;
    var li = document.createElement('li');
    li.className = isH2 ? 'is-h2' : 'is-h3';
    var link = document.createElement('a');
    link.href = '#' + h.id;
    link.textContent = text;
    link.title = text;
    li.appendChild(link);
    links.push(link);
    html += li.outerHTML;
  });
  html += '</ul>';
  nav.innerHTML = html;
  document.body.appendChild(nav);
  links = [].slice.call(nav.querySelectorAll('a'));

  /* below 1400px: the same outline as a collapsible panel at the top of the card */
  var info = document.querySelector('article .article__info');
  if (info) {
    var fold = document.createElement('details');
    fold.className = 'reading-toc-fold d-print-none';
    fold.innerHTML = '<summary>目录 <span class="reading-toc-fold__count">' + n + ' 节</span></summary>' + nav.querySelector('ul').outerHTML;
    info.parentNode.insertBefore(fold, info.nextSibling);
    fold.addEventListener('click', function(e) {
      var t = e.target;
      if (t && t.tagName === 'A') fold.removeAttribute('open');
    });
  }

  var ticking = false, current = -1, lastMax = 0;
  var list = nav.querySelector('ul'), titleEl = nav.querySelector('.reading-toc__title');

  /* keep the active entry inside the outline's own scroll area */
  function ensureActiveVisible() {
    var el = links[current];
    if (!el || !list) return;
    var top = el.offsetTop, bottom = top + el.offsetHeight;
    if (top < list.scrollTop + 8 || bottom > list.scrollTop + list.clientHeight - 8) {
      list.scrollTop = Math.max(0, top - list.clientHeight / 2 + el.offsetHeight / 2);
    }
  }

  /* Below the site header at the top of the page, follows the scroll up, sticks to the
     viewport top, and yields to the footer. Only runs where the outline is visible (>=1400px). */
  function place() {
    if (window.getComputedStyle(nav).display === 'none') return;
    var header = document.querySelector('.page__header');
    var headerBottom = header ? header.getBoundingClientRect().bottom : 0;
    var top = Math.max(16, headerBottom + 24);
    var footer = document.querySelector('.page__footer'); /* parsed after this script, so look it up lazily */
    var footerTop = footer ? footer.getBoundingClientRect().top : Infinity;
    var room = Math.min(window.innerHeight, footerTop - 24) - top; /* space above the footer */
    var max = Math.max(120, room - titleEl.offsetHeight - 16 - 24);
    list.style.maxHeight = max + 'px';
    if (footer) {
      var limit = footerTop - 24 - nav.offsetHeight;
      if (limit < top) top = limit;
    }
    nav.style.top = top + 'px';
    if (Math.abs(max - lastMax) > 1) { lastMax = max; ensureActiveVisible(); }
  }

  function update() {
    ticking = false;
    place();
    var idx = 0;
    for (var i = 0; i < heads.length; i++) {
      if (heads[i].getBoundingClientRect().top <= 120) idx = i; else break;
    }
    if (idx === current) return;
    current = idx;
    links.forEach(function(l, i) { l.parentNode.classList.toggle('is-active', i === idx); });
    ensureActiveVisible();
  }
  window.addEventListener('scroll', function() {
    if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
  }, { passive: true });
  window.addEventListener('resize', update);
  /* comments/images load late and move the footer without any scroll event */
  window.addEventListener('load', update);
  if (window.ResizeObserver) {
    new ResizeObserver(function() {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }).observe(document.body);
  }
  update();
})();
