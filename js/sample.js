// 見本ページの動き(スマホのメニュー・目次の開閉・タブ・よくある質問・追従する目次・TOPへ戻る)
(function () {
  var body = document.body;

  // スマホのメニュー
  var btn = document.querySelector('.slidemenu-btn');
  var overlay = document.getElementById('overlay');
  function closeMenu() { body.classList.remove('open'); if (btn) btn.classList.remove('active'); }
  if (btn) btn.addEventListener('click', function () {
    body.classList.toggle('open'); btn.classList.toggle('active');
  });
  if (overlay) overlay.addEventListener('click', closeMenu);
  document.querySelectorAll('.slide-menu a').forEach(function (a) { a.addEventListener('click', closeMenu); });

  // 確認用: ?menu=open で「サービスを知る」のプルダウンを開いた状態にする
  if (location.search.indexOf('menu=open') > -1) {
    var li = document.querySelector('.h-navlist > li.has-sub');
    if (li) li.classList.add('is-open');
  }

  // 目次の開閉(スマホ)
  document.querySelectorAll('.anchor-box .toggle-btn').forEach(function (t) {
    t.addEventListener('click', function () {
      var box = t.closest('.anchor-box');
      box.classList.toggle('is-open');
      t.classList.toggle('active');
      t.textContent = box.classList.contains('is-open') ? '閉じる' : '開く';
    });
  });

  // タブ
  document.querySelectorAll('.js-tabs').forEach(function (wrap) {
    var links = wrap.querySelectorAll('.tab-list a');
    function show(id) {
      links.forEach(function (a) { a.classList.toggle('current', a.getAttribute('data-href') === id); });
      wrap.querySelectorAll('[data-panel]').forEach(function (p) { p.classList.toggle('show', '#' + p.id === id); });
    }
    links.forEach(function (a) {
      a.addEventListener('click', function (e) { e.preventDefault(); show(a.getAttribute('data-href')); });
    });
    if (links.length) show(links[0].getAttribute('data-href'));
  });

  // よくある質問
  document.querySelectorAll('.accordion-block > .ttl').forEach(function (q) {
    q.setAttribute('tabindex', '0');
    function toggle() { q.parentNode.classList.toggle('is-open'); q.classList.toggle('active'); }
    q.addEventListener('click', toggle);
    q.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
  });

  // PC幅で追従する目次
  var side = document.querySelector('.side-toc');
  var anchorBox = document.querySelector('.anchor-box');
  var sideLinks = side ? side.querySelectorAll('a') : [];
  var hd = document.querySelector('header');
  function onScroll() {
    if (hd) hd.classList.toggle('scrolled', window.scrollY > 100);
    if (side && anchorBox) {
      var r = anchorBox.getBoundingClientRect();
      side.classList.toggle('is-show', r.bottom < 0);
      var cur = null;
      sideLinks.forEach(function (a) {
        var sec = document.querySelector(a.getAttribute('href'));
        if (sec && sec.getBoundingClientRect().top < 200) cur = a;
      });
      sideLinks.forEach(function (a) { a.classList.toggle('current', a === cur); });
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // TOPへ戻る
  var top = document.querySelector('.pagetop');
  if (top) top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
})();
