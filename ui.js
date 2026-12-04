// Steam redesign UI toolkit behaviour: edge glint tracking, click ripples, and button state morphs.
(function () {
  var FX = '.pb,.ghost,.ico,.seg button,.hb,.tabs a';
  var calm = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  document.addEventListener('pointermove', function (e) {
    var b = e.target.closest && e.target.closest(FX); if (!b) return;
    var r = b.getBoundingClientRect();
    b.style.setProperty('--mx', (e.clientX - r.left) + 'px'); b.style.setProperty('--my', (e.clientY - r.top) + 'px');
  });
  document.addEventListener('pointerdown', function (e) {
    var b = e.target.closest && e.target.closest(FX);
    if (!b || calm || b.classList.contains('pb-green')) return;
    var add = function (cls, d) { setTimeout(function () { if (!b.isConnected) return; var s = document.createElement('span'); s.className = 'rp ' + cls; b.appendChild(s); s.addEventListener('animationend', function () { s.remove(); }); }, d); };
    if (b.classList.contains('pb')) { add('big', 0); add('big', 140); } else add('small', 0);
  });
  // Tooltip: one floating label for every [data-tip]; '|' starts a new line, '*text*' is bold.
  var tip = document.createElement('div'); tip.className = 'tip'; tip.setAttribute('role', 'tooltip');
  var show = function (el) {
    var t = el.getAttribute('data-tip'); if (!t) return;
    if (!tip.isConnected) document.body.appendChild(tip);
    tip.innerHTML = t.split('|').map(function (l) { return l.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\*(.+?)\*/g, '<b>$1</b>').replace(/_(.+?)_/g, '<i>$1</i>'); }).join('\n');
    var r = el.getBoundingClientRect(); tip.style.left = (r.left + r.width / 2) + 'px'; tip.style.top = r.top + 'px';
    tip.classList.add('on');
  };
  var hide = function () { tip.classList.remove('on'); };
  document.addEventListener('pointerover', function (e) { var el = e.target.closest && e.target.closest('[data-tip]'); if (el) show(el); else hide(); });
  document.addEventListener('focusin', function (e) { var el = e.target.closest && e.target.closest('[data-tip]'); if (el) show(el); else hide(); });
  document.addEventListener('scroll', hide, true);
  // Morph: call UI.snap(root) before a re-render and UI.morph(root) after it.
  // A button that keeps its data-k but changes data-st grows or shrinks to its new width,
  // fades its colour across and slides its new label in.
  var EASE = 'cubic-bezier(.16,1,.3,1)';
  window.UI = {
    snap: function (root) {
      var m = {};
      root.querySelectorAll('[data-k]').forEach(function (el) { var k = el.dataset.k; (m[k] = m[k] || []).push({ st: el.dataset.st, w: el.getBoundingClientRect().width, bg: getComputedStyle(el).backgroundColor, sh: getComputedStyle(el).boxShadow }); });
      root.querySelectorAll('[data-m]').forEach(function (el) { var r = el.getBoundingClientRect(); m['m:' + el.dataset.m] = { w: r.width, h: r.height, o: getComputedStyle(el).strokeDasharray }; });
      return m;
    },
    morph: function (root, m) {
      if (!m) return; var seen = {};
      if (!calm) root.querySelectorAll('[data-m]').forEach(function (el) {
        var o = m['m:' + el.dataset.m]; if (!o || !el.animate) return; var r = el.getBoundingClientRect(), cs = getComputedStyle(el);
        if (el instanceof SVGElement) { if (o.o && o.o !== cs.strokeDasharray) el.animate([{ strokeDasharray: o.o }, { strokeDasharray: cs.strokeDasharray }], { duration: 600, easing: EASE }); return; }
        if (Math.abs(o.w - r.width) > .5 || Math.abs(o.h - r.height) > .5) el.animate([{ width: o.w + 'px', height: o.h + 'px' }, { width: r.width + 'px', height: r.height + 'px' }], { duration: 600, easing: EASE });
      });
      root.querySelectorAll('[data-k]').forEach(function (el) {
        var k = el.dataset.k, i = seen[k] = (seen[k] || 0); seen[k]++;
        var o = (m[k] || [])[i]; if (!o || o.st === el.dataset.st || calm || !el.animate) return;
        var cs = getComputedStyle(el), w = el.getBoundingClientRect().width;
        el.animate([{ width: o.w + 'px', backgroundColor: o.bg, boxShadow: o.sh }, { width: w + 'px', backgroundColor: cs.backgroundColor, boxShadow: cs.boxShadow }], { duration: 520, easing: EASE });
        el.querySelectorAll('.pb-l,.pb-s').forEach(function (l, j) { l.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 380, delay: 80 + j * 40, easing: EASE, fill: 'backwards' }); });
      });
    }
  };
})();
