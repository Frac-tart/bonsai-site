// 最小の JS。無くてもページは読める。
// 1) site.config.js のリンク先を [data-link] に入れる  2) 冒頭のハイライトから子ノードへの線を引く
// 3) 実アプリの録画（video.demo-video）を、画面に入ったときだけ再生する
(function () {
  var d = document, cfg = window.BONSAI_SITE || {};
  d.documentElement.classList.add('js');

  // data-link の名前 → site.config.js の値。空の値のボタンは「準備中」になる
  var map = { mac: cfg.downloadMac, windows: cfg.downloadWindows, desktop: cfg.buyDesktop, ios: cfg.appStore };
  d.querySelectorAll('[data-link]').forEach(function (a) {
    var k = a.getAttribute('data-link');
    if (k === 'support') { if (cfg.supportEmail) a.href = 'mailto:' + cfg.supportEmail; return; }
    if (k === 'tip') { if (cfg.tip) { a.href = cfg.tip; a.parentNode.hidden = false; } return; }
    if (map[k]) { a.href = map[k]; return; }
    // 先がまだ無いボタンは「準備中」にして押せなくする
    if (k in map) {
      a.removeAttribute('href'); a.setAttribute('aria-disabled', 'true'); a.classList.add('is-soon');
      var ja = (d.documentElement.lang || '').indexOf('ja') === 0;
      var s = d.createElement('span'); s.className = 'soon'; s.textContent = ja ? '（準備中）' : ' (coming soon)';
      a.appendChild(s);
    }
  });

  var hero = d.querySelector('.hero-text'), mark = d.querySelector('mark.hl'), child = d.querySelector('.child');
  if (!hero || !mark || !child || !window.SVGElement) return;
  var NS = 'http://www.w3.org/2000/svg';
  var svg = d.createElementNS(NS, 'svg'); svg.setAttribute('class', 'branch-line'); svg.setAttribute('aria-hidden', 'true');
  var path = d.createElementNS(NS, 'path'), dot = d.createElementNS(NS, 'circle');
  dot.setAttribute('r', '3.2'); svg.appendChild(path); svg.appendChild(dot); hero.appendChild(svg);

  function draw() {
    var h = hero.getBoundingClientRect(), rects = mark.getClientRects(), c = child.getBoundingClientRect();
    if (!rects.length) return;
    var m = rects[rects.length - 1]; // 折り返したときは最後の行から
    var sx = m.left + Math.min(m.width / 2, 40) - h.left, sy = m.bottom - h.top;
    var ty = c.top + c.height / 2 - h.top, tx = c.left - h.left;
    var d1;
    if (sx < tx - 16) d1 = 'M' + sx + ' ' + sy + ' V' + (ty - 8) + ' Q' + sx + ' ' + ty + ' ' + (sx + 8) + ' ' + ty + ' H' + tx;
    else { var midY = (sy + c.top - h.top) / 2, cx = c.left - h.left + 24; d1 = 'M' + sx + ' ' + sy + ' V' + midY + ' H' + cx + ' V' + (c.top - h.top); }
    path.setAttribute('d', d1);
    dot.setAttribute('cx', sx); dot.setAttribute('cy', sy);
    try { svg.style.setProperty('--len', Math.ceil(path.getTotalLength())); } catch (e) {}
  }
  draw();
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(draw);
  var t; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(draw, 60); });
})();

(function () {
  // 自動再生の属性は付けず、ここで再生する。動きを減らす設定のときは止めたまま（poster の静止画）にし、
  // 画面の外では止める。どちらも右下のボタンで再生・一時停止できる。JS が無いときは video の controls のまま。
  var d = document, vids = d.querySelectorAll('video.demo-video');
  if (!vids.length) return;
  var ja = (d.documentElement.lang || '').indexOf('ja') === 0;
  var L = ja ? { pause: '一時停止', play: '再生' } : { pause: 'Pause', play: 'Play' };
  var mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var reduce = function () { return !!(mq && mq.matches); };
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { e.target._vis = e.isIntersecting; e.target._update(); });
  }, { threshold: 0.25 }) : null;
  vids.forEach(function (v) {
    v.removeAttribute('controls'); v.muted = true;
    var btn = d.createElement('button'); btn.type = 'button'; btn.className = 'demo-toggle';
    v.parentNode.appendChild(btn);
    var fc = v.closest('figure') && v.closest('figure').querySelector('figcaption'), cap = fc ? fc.textContent.trim() : '';
    v._off = reduce(); v._vis = !io;
    v._update = function () {
      if (v._vis && !v._off) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause();
      btn.textContent = v._off ? L.play : L.pause;
      if (cap) btn.setAttribute('aria-label', btn.textContent + ': ' + cap);
    };
    btn.addEventListener('click', function () { v._off = !v._off; v._update(); });
    if (io) io.observe(v);
    v._update();
  });
  if (mq && mq.addEventListener) mq.addEventListener('change', function () { vids.forEach(function (v) { v._off = reduce(); v._update(); }); });
})();

(function () {
  // 料金表（スマホ）: プランの名前のボタンを作り、選んだ列だけを見せる。広い画面では CSS がボタンを隠し、表をそのまま出す
  var d = document, ja = (d.documentElement.lang || '').indexOf('ja') === 0;
  d.querySelectorAll('table.plans-3').forEach(function (t) {
    var bar = d.createElement('div'), btns = [];
    bar.className = 'plan-tabs'; bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', ja ? '見るプランを選ぶ' : 'Choose a plan to view');
    function show(n) { t.setAttribute('data-plan', n); btns.forEach(function (b, i) { b.setAttribute('aria-pressed', i + 1 === n ? 'true' : 'false'); }); }
    t.querySelectorAll('thead .plan-name').forEach(function (p, i) {
      var b = d.createElement('button'); b.type = 'button'; b.textContent = p.textContent;
      b.addEventListener('click', function () { show(i + 1); }); btns.push(b); bar.appendChild(b);
    });
    t.parentNode.insertBefore(bar, t); t.classList.add('has-tabs'); show(1);
  });
})();
