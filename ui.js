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
  // Morph: call UI.snap(root) before a re-render and UI.morph(root) after it.
  // A button that keeps its data-k but changes data-st grows or shrinks to its new width,
  // fades its colour across and slides its new label in.
  var EASE = 'cubic-bezier(.16,1,.3,1)';
  window.UI = {
    snap: function (root) {
      var m = {};
      root.querySelectorAll('[data-k]').forEach(function (el) { var k = el.dataset.k; (m[k] = m[k] || []).push({ st: el.dataset.st, w: el.getBoundingClientRect().width, bg: getComputedStyle(el).backgroundColor, sh: getComputedStyle(el).boxShadow }); });
      return m;
    },
    morph: function (root, m) {
      if (!m) return; var seen = {};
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
