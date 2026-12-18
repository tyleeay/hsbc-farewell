/* The card shell: one scene in the index, the letter card, and teammates as the only people you can pick. */
(function () {
'use strict';
var XS = window.XS;
XS.cardText = { listHead: 'Open the card', listNote: 'two offices, one team', docTitle: 'Thank you, team' };
XS.manifest = [{ id: 'guangzhou', rank: 2, hidden: true, title: 'Guangzhou', made: 'Our colleagues across the border', era: 'The Guangzhou meeting room · December 2026', blurb: 'Benson, Charles, Jennifer, Jane, Rachel and Shirley around the meeting table, on a call with Hong Kong. Tap anyone to read their note.' }, { id: 'office', rank: 1, title: 'Our floor', made: 'CIB Data & Analytics', era: 'HSBC Tower 1, Olympics, Hong Kong · December 2026',
  blurb: 'The whole floor cut open: the window, the benches, the snack corner, the ramp down to the pantry and the second room through the glass. Tap a teammate to read their note.' }];
XS.ui.init();

var rt = XS.rt;
XS.pickable = function (p) { return !!(p && p.o && p.o.letter); };   /* only teammates answer a tap or a hover */
function $(id) { return document.getElementById(id); }
/* only the named teammates can be picked: tapping anyone else does nothing */
var setFollow0 = rt.setFollow;
rt.setFollow = function (p) { if (p && !(p.o && p.o.letter)) return; setFollow0(p); if (p && window.innerWidth <= 640 && rt.cam) rt.cam.tpx = Math.max(rt.cam.tpx, 64); };
var pick0 = rt.pickPerson;

var onFollow0 = rt.ui.onFollow;
rt.ui.onFollow = function (p) {
  onFollow0(p);
  var card = $('xs-letter'), fol = $('xs-follow');
  if (!p || !p.o || !p.o.letter) { card.hidden = true; rt.followPadB = 0; return; }
  fol.hidden = true;
  $('xs-letter-name').textContent = p.name;
  $('xs-letter-role').textContent = ''; $('xs-letter-role').hidden = true;
  var body = $('xs-letter-body'); body.textContent = '';
  p.o.letter.forEach(function (para) { var e = document.createElement('p'); e.textContent = para; body.appendChild(e); });
  card.hidden = false; card.scrollTop = 0;
  rt.followPadB = window.innerWidth <= 640 ? card.getBoundingClientRect().height + 20 : 0;
  var v = $('xs-viewer'); if (v) v.classList.add('xs-hascard');
};
(function (cv) { var d0 = null;
  cv.addEventListener('pointerdown', function (e) { d0 = [e.clientX, e.clientY]; });
  cv.addEventListener('click', function (e) {
    if (!d0 || Math.hypot(e.clientX - d0[0], e.clientY - d0[1]) > 6) return;
    var r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, T = (XS.office && XS.office.tags) || [];
    for (var i = T.length - 1; i >= 0; i--) { var t = T[i]; if (x >= t.x - 4 && x <= t.x + t.w + 4 && y >= t.y - 4 && y <= t.y + t.h + 4) { if (rt.follow !== t.p) rt.setFollow(t.p); return; } }
  });
})($('xs-canvas'));
/* the plane: a short flight, then the other office opens as its own page */
function atGZ() { return !!(rt.S && rt.S.id === 'guangzhou'); }
function flyLabel() { var l = $('xs-fly-lbl'), b = $('xs-btn-fly'); if (!l) return; var g = atGZ(), sm = window.innerWidth <= 640; l.textContent = g ? (sm ? 'HK' : 'Hong Kong') : (sm ? 'GZ' : 'Guangzhou'); b.title = g ? 'Fly back to Hong Kong' : 'Fly to Guangzhou'; b.setAttribute('aria-label', b.title); }
var flying = false;
/* the plane follows the same curve as the dashed trail (M40 190 Q380 -40 720 190), driven frame by frame so it runs on every browser */
function flyPlane(dir, dur) {
  var pl = document.querySelector('.xs-fl-plane'), t0 = performance.now(), A = [40, 190], C = [380, -40], B = [720, 190];
  if (dir < 0) { var tmp = A; A = B; B = tmp; }
  function at(u) { var v = 1 - u; return [v * v * A[0] + 2 * v * u * C[0] + u * u * B[0], v * v * A[1] + 2 * v * u * C[1] + u * u * B[1], 2 * v * (C[0] - A[0]) + 2 * u * (B[0] - C[0]), 2 * v * (C[1] - A[1]) + 2 * u * (B[1] - C[1])]; }
  function place(u) { var q = at(u), a = Math.atan2(q[3], q[2]); pl.style.transform = 'translate(' + (q[0] - 46).toFixed(1) + 'px,' + (q[1] - 32).toFixed(1) + 'px) rotate(' + a.toFixed(3) + 'rad)' + (dir < 0 ? ' scaleY(-1)' : ''); }
  function step(now) { var k = Math.min(1, (now - t0) / dur), u = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; place(u); if (k < 1) requestAnimationFrame(step); }
  place(0); requestAnimationFrame(step);
}
$('xs-btn-fly').onclick = function () {
  if (flying || !rt.S) return; flying = true;
  var toGZ = !atGZ(), target = toGZ ? 'guangzhou' : 'office', ov = $('xs-flight'), DUR = 1700;
  if (rt.follow) rt.setFollow(null); if (rt.tourIdx >= 0) rt.tourStop();
  $('xs-flight-text').textContent = toGZ ? 'Flying to Guangzhou…' : 'Flying back to Hong Kong…';
  ov.hidden = false; ov.firstElementChild.style.transform = 'scale(' + Math.min(1, (window.innerWidth - 24) / 760).toFixed(3) + ')'; void ov.offsetWidth; ov.classList.add('xs-on');
  /* the whole flight plays first; only after landing does the other office load (building a floor briefly holds the page, which used to freeze the plane mid-air) */
  setTimeout(function () { flyPlane(toGZ ? 1 : -1, DUR); }, 250);
  setTimeout(function () {
    location.hash = target; var tries = 0;
    (function wait() { tries++; if ((rt.S && rt.S.id === target && $('xs-loading').hidden) || tries > 80) setTimeout(function () { ov.classList.remove('xs-on'); setTimeout(function () { ov.hidden = true; flying = false; flyLabel(); }, 400); }, 300); else setTimeout(wait, 100); })();
  }, 250 + DUR + 150);
};
setInterval(flyLabel, 700);
$('xs-letter-close').onclick = function () { rt.setFollow(null); };
/* bottom-sheet flick to close on phones */
(function (card) { var y0 = 0, on = false;
  card.addEventListener('touchstart', function (e) { on = e.touches.length === 1 && card.scrollTop <= 0; y0 = e.touches[0].clientY; }, { passive: true });
  card.addEventListener('touchend', function (e) { if (!on) return; on = false; var dy = (e.changedTouches[0] || {}).clientY - y0; if (dy > 70 && window.innerWidth <= 640) rt.setFollow(null); });
})($('xs-letter'));
})();
