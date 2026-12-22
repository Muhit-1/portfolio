// Contact: the ID card hangs from two pinned cords. It drops and swings when the page
// opens, and can be grabbed and thrown. A small rope simulation, no library.
import { init, reduceMotion } from './shared.js';

init({ page: 'contact' });

var hang = document.getElementById('hang'), rope = document.getElementById('rope');
var clip = document.getElementById('clip'), card = document.getElementById('idcard');
var pinA = document.getElementById('pin-a'), pinB = document.getElementById('pin-b');

var LINKS = 14;          // pieces in each cord
var CLIP_TO_CARD = 190;  // distance from the metal clip to the card's centre of weight
var PIN_Y = 16;
var width = 0, pinLeft, pinRight, knot, weight, cordLeft, cordRight, piece = 0;
var drag = null, grab = { x: 0, y: 0 }, frameId = 0, last = 0, spare = 0, quiet = 0;

function point(x, y, w) { return { x: x, y: y, px: x, py: y, w: w }; }   // w: how easily it moves, 0 = pinned

function reset() {
  width = hang.clientWidth;
  var cx = width / 2, spread = Math.min(110, width * 0.28);
  pinLeft = point(cx - spread, PIN_Y, 0);
  pinRight = point(cx + spread, PIN_Y, 0);
  pinA.style.left = pinLeft.x + 'px';
  pinB.style.left = pinRight.x + 'px';
  piece = Math.hypot(spread, 166) / LINKS;
  // start held out to one side, less far on narrow screens, so it falls and swings
  var side = Math.max(0.2, Math.min(0.45, (width - 250) / 480));
  var k = reduceMotion ? { x: cx, y: 182 } : { x: cx, y: 60 };
  var c = reduceMotion ? { x: cx, y: 182 + CLIP_TO_CARD }
    : { x: cx - CLIP_TO_CARD * side, y: 60 + CLIP_TO_CARD * Math.sqrt(1 - side * side) };
  knot = point(k.x, k.y, 0.35);
  weight = point(c.x, c.y, 0.12);
  function cord(from) {
    var list = [from];
    for (var i = 1; i < LINKS; i++) {
      var f = i / LINKS;
      list.push(point(from.x + (knot.x - from.x) * f, from.y + (knot.y - from.y) * f, 1));
    }
    list.push(knot);
    return list;
  }
  cordLeft = cord(pinLeft);
  cordRight = cord(pinRight);
  draw();
}

function fall(p) {
  if (!p.w) return;
  var vx = (p.x - p.px) * 0.987, vy = (p.y - p.py) * 0.987;
  quiet = Math.max(quiet, Math.abs(vx) + Math.abs(vy));
  p.px = p.x; p.py = p.y;
  p.x += vx; p.y += vy + 0.62;
}

// keeps two points `len` apart; a cord may go slack, the clip-to-card rod may not
function tie(a, b, len, stiff, rigid) {
  var dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 0.001;
  if (!rigid && d <= len) return;
  var total = a.w + b.w;
  if (!total) return;
  var f = (d - len) / d * stiff;
  a.x += dx * f * a.w / total; a.y += dy * f * a.w / total;
  b.x -= dx * f * b.w / total; b.y -= dy * f * b.w / total;
}

function step() {
  quiet = 0;
  cordLeft.slice(1, LINKS).concat(cordRight.slice(1, LINKS)).forEach(fall);
  fall(knot);
  fall(weight);
  if (drag) {
    weight.px = weight.x; weight.py = weight.y;
    weight.x += (drag.x - weight.x) * 0.55; weight.y += (drag.y - weight.y) * 0.55;
  }
  for (var n = 0; n < 22; n++) {
    for (var i = 0; i < LINKS; i++) {
      tie(cordLeft[i], cordLeft[i + 1], piece, 0.9);
      tie(cordRight[i], cordRight[i + 1], piece, 0.9);
    }
    tie(knot, weight, CLIP_TO_CARD, 1, true);
  }
}

function curve(p) {
  var d = 'M' + p[0].x.toFixed(1) + ' ' + p[0].y.toFixed(1);
  for (var i = 1; i < p.length - 1; i++) {
    d += ' Q' + p[i].x.toFixed(1) + ' ' + p[i].y.toFixed(1) + ' ' +
      ((p[i].x + p[i + 1].x) / 2).toFixed(1) + ' ' + ((p[i].y + p[i + 1].y) / 2).toFixed(1);
  }
  var end = p[p.length - 1];
  return d + ' L' + end.x.toFixed(1) + ' ' + end.y.toFixed(1);
}
function cordSvg(d) {
  return '<path class="cord-shadow" d="' + d + '"/><path class="cord" d="' + d + '"/><path class="cord-weave" d="' + d + '"/>';
}

var METAL = '<defs><linearGradient id="metal" x1="0" x2="1"><stop offset="0" stop-color="#6F7684"/><stop offset=".45" stop-color="#F2F4F8"/><stop offset="1" stop-color="#7B8290"/></linearGradient></defs>';
var CLASP = '<rect x="-13" y="-9" width="26" height="16" rx="6" fill="url(#metal)"/><circle cy="15" r="7.5" fill="none" stroke="url(#metal)" stroke-width="4"/><circle cy="15" r="9.5" fill="none"/><rect x="-5" y="21" width="10" height="7" rx="2" fill="url(#metal)"/><path d="M-8 28h16l-2 20c-1 7-11 7-12 0z" fill="url(#metal)"/><path d="M-3 33v12c1 3 5 3 6 0V33" fill="none"/>';
rope.innerHTML = '<g></g>';
clip.innerHTML = METAL + '<g stroke="#2A2E38" stroke-width="1.4">' + CLASP + '</g>';

function draw() {
  var angle = Math.atan2(weight.x - knot.x, weight.y - knot.y), deg = -angle * 180 / Math.PI, drop = 40;
  card.style.transform = 'translate(' + (knot.x + Math.sin(angle) * drop - card.offsetWidth / 2) + 'px,' +
    (knot.y + Math.cos(angle) * drop) + 'px) rotate(' + deg + 'deg)';
  rope.firstChild.innerHTML = cordSvg(curve(cordLeft)) + cordSvg(curve(cordRight));
  clip.lastChild.setAttribute('transform', 'translate(' + knot.x + ' ' + knot.y + ') rotate(' + deg + ')');
}

var still = 0;
function loop(now) {
  spare += Math.min(50, now - last);
  last = now;
  while (spare > 16.6) { step(); spare -= 16.6; still = (quiet < 0.02 && !drag) ? still + 1 : 0; }
  draw();
  // stop working once it hangs still
  frameId = still > 60 ? 0 : requestAnimationFrame(loop);
}
function wake() {
  still = 0;
  if (frameId) return;
  last = performance.now();
  spare = 0;
  frameId = requestAnimationFrame(loop);
}
function play() {
  reset();
  if (!reduceMotion) wake();
}

function local(e) {
  var r = hang.getBoundingClientRect();
  return { x: e.clientX - r.left, y: e.clientY - r.top };
}
card.addEventListener('pointerdown', function (e) {
  var p = local(e);
  grab = { x: weight.x - p.x, y: weight.y - p.y };
  drag = { x: weight.x, y: weight.y };
  card.setPointerCapture(e.pointerId);
  e.preventDefault();
  wake();
});
card.addEventListener('pointermove', function (e) {
  if (!drag) return;
  var p = local(e), x = p.x + grab.x, y = p.y + grab.y;
  // the cords only reach so far
  var mx = width / 2, max = piece * LINKS + CLIP_TO_CARD - 30, d = Math.hypot(x - mx, y - PIN_Y);
  if (d > max) { x = mx + (x - mx) * max / d; y = PIN_Y + (y - PIN_Y) * max / d; }
  drag = { x: x, y: y };
});
function release() { drag = null; }
card.addEventListener('pointerup', release);
card.addEventListener('pointercancel', release);

// phones fire "resize" while scrolling, so start again only when the width really changes
window.addEventListener('resize', function () { if (hang.clientWidth !== width) play(); });

play();
