// 最小の JS。無くてもページは読める。
// 1) site.config.js のリンク先を [data-link] に入れる  2) 冒頭のハイライトから子ノードへの線を引く
(function () {
  var d = document, cfg = window.BONSAI_SITE || {};
  d.documentElement.classList.add('js');

  var map = { mac: cfg.downloadMac, windows: cfg.downloadWindows, buy: cfg.buyPro };
  d.querySelectorAll('[data-link]').forEach(function (a) {
    var k = a.getAttribute('data-link');
    if (k === 'support') { if (cfg.supportEmail) a.href = 'mailto:' + cfg.supportEmail; return; }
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
