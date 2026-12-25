/* GuitarKing app-mode (bundled Android app only; injected at app build time,
   never on the website). Bottom nav: Home, Search, Tuner, Library, More.
   Chords/Blog/Writer leave the bar; extras live on the More page. */
(function () {
  if (window.__gkAppMode) return;
  window.__gkAppMode = true;
  try { var sp = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.SplashScreen; if (sp && sp.hide) sp.hide({ fadeOutDuration: 250 }); } catch (e) {}

  /* Status bar follows the site theme: dark bar + light icons in dark
     mode, white bar + dark icons in light mode. Native insets keep the
     web content below the status bar, so it never overlaps the page. */
  function syncStatusBar() {
    try {
      var sb = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.StatusBar;
      if (!sb) return;
      var light = document.documentElement.classList.contains('light');
      if (sb.setStyle) sb.setStyle({ style: light ? 'LIGHT' : 'DARK' });
      if (sb.setBackgroundColor) sb.setBackgroundColor({ color: light ? '#ffffff' : '#0a0a0a' });
    } catch (e) {}
  }
  syncStatusBar();
  new MutationObserver(syncStatusBar).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  var writerAccess = false;

  function el(tag, css, text) {
    var e = document.createElement(tag);
    if (css) e.style.cssText = css;
    if (text) e.textContent = text;
    return e;
  }

  function closeMore() {
    var p = document.getElementById('gk-more-page');
    if (p) p.remove();
  }

  function go(hash) {
    closeMore();
    if (location.hash === hash) { location.hash = '#/'; setTimeout(function(){ location.hash = hash; }, 30); }
    else location.hash = hash;
  }

  function headerButton(words) {
    var btns = document.querySelectorAll('header button, header a');
    for (var i = 0; i < btns.length; i++) {
      var label = (btns[i].getAttribute('aria-label') || btns[i].title || btns[i].textContent || '').toLowerCase();
      for (var j = 0; j < words.length; j++) if (label.indexOf(words[j]) !== -1) return btns[i];
    }
    return null;
  }

  function openMore() {
    closeMore();
    var dark = document.documentElement.classList.contains('dark') ||
      getComputedStyle(document.body).backgroundColor !== 'rgb(255, 255, 255)';
    var page = el('div',
      'position:fixed;inset:0;z-index:90;overflow-y:auto;padding:28px 20px 96px;' +
      'background:' + (dark ? 'rgba(10,10,10,.97)' : 'rgba(250,250,250,.97)') + ';' +
      'color:' + (dark ? '#fafafa' : '#111') + ';font-family:inherit;direction:rtl');
    page.id = 'gk-more-page';
    page.appendChild(el('h1', 'font-size:28px;font-weight:900;margin:8px 4px 4px', 'بیشتر'));
    page.appendChild(el('p', 'opacity:.6;margin:0 4px 22px;font-size:14px', 'گیتارکینگ · نسخهٔ اپلیکیشن ۱.۰.۰'));
    var items = [
      ['وبلاگ', '#/blog'],
      writerAccess ? ['پنل نویسنده', '#/writer'] : null,
      ['تماس با ما', '#/contact'],
      ['دربارهٔ گیتارکینگ', '#/about'],
      ['حریم خصوصی', '#/privacy'],
      ['حساب کاربری', '#/account']
    ].filter(Boolean);
    items.forEach(function (it) {
      var b = el('button',
        'display:flex;width:100%;align-items:center;justify-content:space-between;' +
        'padding:17px 18px;margin:0 0 10px;border-radius:999px;border:1px solid ' +
        (dark ? 'rgba(255,255,255,.14);background:rgba(255,255,255,.06);color:#fafafa'
              : 'rgba(0,0,0,.1);background:rgba(0,0,0,.04);color:#111') +
        ';font-size:16px;font-weight:700;font-family:inherit;cursor:pointer;text-align:right');
      b.appendChild(el('span', '', it[0]));
      b.appendChild(el('span', 'opacity:.45', '‹'));
      b.onclick = function () { go(it[1]); };
      page.appendChild(b);
    });
    [['تغییر تم (روشن/تیره)', ['theme', 'تم', 'dark', 'light']],
     ['زبان (فارسی/English)', ['language', 'زبان', 'english', 'فا']]].forEach(function (pair) {
      var target = headerButton(pair[1]);
      if (!target) return;
      var b = el('button',
        'display:flex;width:100%;align-items:center;justify-content:space-between;' +
        'padding:17px 18px;margin:0 0 10px;border-radius:999px;border:1px solid ' +
        (dark ? 'rgba(255,255,255,.14);background:rgba(255,255,255,.06);color:#fafafa'
              : 'rgba(0,0,0,.1);background:rgba(0,0,0,.04);color:#111') +
        ';font-size:16px;font-weight:700;font-family:inherit;cursor:pointer;text-align:right', pair[0]);
      b.onclick = function () { target.click(); closeMore(); };
      page.appendChild(b);
    });
    document.body.appendChild(page);
  }

  function applyNav() {
    var navs = document.querySelectorAll('nav');
    navs.forEach(function (nav) {
      var links = nav.querySelectorAll('a[href]');
      var hrefs = Array.prototype.map.call(links, function (a) { return a.getAttribute('href'); });
      if (hrefs.indexOf('#/tuner') === -1 || hrefs.indexOf('#/library') === -1) return;
      links.forEach(function (a) {
        var h = a.getAttribute('href');
        if (h === '#/writer') writerAccess = true;
        if (h === '#/chords' || h === '#/blog' || h === '#/writer') a.style.display = 'none';
        else a.addEventListener('click', closeMore);
      });
      if (!nav.querySelector('#gk-more-btn')) {
        var btn = el('button',
          'display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;' +
          'background:none;border:0;color:inherit;font-size:11px;font-weight:700;font-family:inherit;cursor:pointer');
        btn.id = 'gk-more-btn';
        btn.innerHTML = '<span style="font-size:19px;line-height:1">•••</span><span>بیشتر</span>';
        btn.onclick = openMore;
        nav.appendChild(btn);
      }
      nav.style.gridTemplateColumns = 'repeat(5, 1fr)';
    });
  }

  new MutationObserver(applyNav).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener('DOMContentLoaded', applyNav);
  applyNav();
})();
