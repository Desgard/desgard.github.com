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

  var ticking = false, current = -1;
  /* keep the fixed outline above the full-width footer: shift it up as the footer scrolls in */
  function avoidFooter() {
    var footer = document.querySelector('.page__footer'); /* parsed after this script, so look it up lazily */
    if (!footer || !nav.offsetHeight) return;
    var base = parseFloat(window.getComputedStyle(nav).top) || 0;
    nav.style.top = '';
    base = parseFloat(window.getComputedStyle(nav).top) || base;
    var limit = footer.getBoundingClientRect().top - 24 - nav.offsetHeight;
    if (limit < base) nav.style.top = limit + 'px';
  }
  function update() {
    ticking = false;
    avoidFooter();
    var idx = 0;
    for (var i = 0; i < heads.length; i++) {
      if (heads[i].getBoundingClientRect().top <= 120) idx = i; else break;
    }
    if (idx === current) return;
    current = idx;
    links.forEach(function(l, i) { l.parentNode.classList.toggle('is-active', i === idx); });
    var el = links[idx];
    var box = nav.querySelector('ul');
    if (el && box) {
      var top = el.offsetTop - box.offsetTop;
      if (top < box.scrollTop || top > box.scrollTop + box.clientHeight - 40) box.scrollTop = top - 60;
    }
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
