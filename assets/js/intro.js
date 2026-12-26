// はじめて開いたときに、紹介動画を画面いっぱいに流す（トップの日英2ページだけ）。
// ブラウザは音つきの自動再生を止めるので、音なしで始め、ボタンで音を出す。
// 出さないとき: 見終えた・スキップした人の2回目以降、動きを減らす設定、データ節約の設定、#pricing などへ直接来たとき。
// 確認用: URL に ?intro を付けると、何度でも出る。
(function () {
  var d = document, w = window, root = d.documentElement, KEY = 'bonsai-mind-intro';
  var force = /[?&]intro\b/.test(location.search), seen = false;
  try { seen = !!localStorage.getItem(KEY); } catch (e) {}
  var calm = w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var save = navigator.connection && navigator.connection.saveData;
  if (!w.HTMLDialogElement || (!force && (seen || calm || save || location.hash))) return;

  var ja = root.lang.indexOf('ja') === 0, l = ja ? 'ja' : 'en';
  var T = ja ? { name: '紹介動画', on: '音を出して最初から見る', off: '音を消す', back: '音を出す', skip: 'スキップ' }
             : { name: 'Introduction video', on: 'Watch with sound', off: 'Mute', back: 'Unmute', skip: 'Skip' };
  var base = (ja ? '../' : '') + 'assets/video/pv-' + l;

  var box = d.createElement('dialog'); box.className = 'intro'; box.setAttribute('aria-label', T.name);
  var v = d.createElement('video');
  v.muted = true; v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.preload = 'auto';
  v.poster = base + '-poster.webp';
  var small = Math.min(screen.width, screen.height) <= 720;
  // 全員に流れるので、#video の動画（43〜75MB）ではなく、軽く書き出したもの（約20MB）を使う
  v.src = base + (!small && v.canPlayType('video/mp4; codecs="av01.0.08M.10, mp4a.40.2"') === 'probably' ? '-intro-av1.mp4' : '-720.mp4');
  var bar = d.createElement('div'); bar.className = 'intro-bar';
  var button = function (cls, text) { var b = d.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = text; bar.appendChild(b); return b; };
  var sound = button('intro-sound', T.on), skip = button('intro-skip', T.skip);
  box.appendChild(v); box.appendChild(bar); d.body.appendChild(box);

  var done = false, heard = false, timer;
  function close() {
    if (done) return; done = true; clearTimeout(timer);
    v.pause(); box.classList.add('is-leaving'); root.classList.remove('intro-open');
    setTimeout(function () { if (box.open) box.close(); v.removeAttribute('src'); v.load(); box.remove(); }, calm ? 0 : 350);
  }
  sound.addEventListener('click', function () {
    if (!heard) { heard = true; v.currentTime = 0; v.muted = false; } else v.muted = !v.muted;
    sound.textContent = v.muted ? T.back : T.off;
    if (v.paused) v.play().catch(close);
  });
  skip.addEventListener('click', close);
  box.addEventListener('cancel', function (e) { e.preventDefault(); close(); }); // Esc
  v.addEventListener('ended', close);
  v.addEventListener('error', function () { close(); });
  v.addEventListener('playing', function () { clearTimeout(timer); try { localStorage.setItem(KEY, '1'); } catch (e) {} });

  root.classList.add('intro-open'); box.showModal(); skip.focus({ preventScroll: true });
  timer = setTimeout(close, 8000); // 8秒たっても始まらない回線では、待たせずにページを見せる
  var p = v.play(); if (p && p.catch) p.catch(close); // 省電力モードなどで自動再生が止められたとき
})();
