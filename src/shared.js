/* Shared by every page: page furniture, the top menu, theme toggle,
 reveal animations and the pencil trail. Project data is in data.js. */
import { CATS, CLIENT_CATS, OWN_CATS, projects, clientProjects, ownProjects, ofCat } from './data.js';

var root = document.documentElement;
root.classList.remove('no-js');
root.classList.add('js');
export var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var base = import.meta.env.BASE_URL;

// The theme is not stored anywhere. A manual choice rides along on links
// between the pages as ?theme=, so it survives going to a project and back.
var query = new URLSearchParams(window.location.search);
var theme = query.get('theme') === 'dark' || query.get('theme') === 'light' ? query.get('theme') : '';
if (theme) root.setAttribute('data-theme', theme);

function withTheme(target) {
  if (!theme) return target;
  var hash = '';
  var i = target.indexOf('#');
  if (i > -1) { hash = target.slice(i); target = target.slice(0, i); }
  var parts = target.split('?');
  var p = new URLSearchParams(parts[1] || '');
  p.set('theme', theme);
  return parts[0] + '?' + p.toString() + hash;
}
export function syncLinks() {
  [].forEach.call(document.querySelectorAll('a[data-nb]'), function (a) {
    a.setAttribute('href', withTheme(a.getAttribute('data-nb')));
  });
  if (!theme) return;
  var p = new URLSearchParams(window.location.search);
  p.set('theme', theme);
  window.history.replaceState(null, '', window.location.pathname + '?' + p.toString() + window.location.hash);
}

export function checkSvg() {
  return '<svg viewBox="0 0 30 30" aria-hidden="true"><rect class="box" x="3" y="6" width="20" height="20" rx="2.5"/><path class="tick" pathLength="1" d="M8 16 l5 6 L27 3"/></svg>';
}

export function scribble(path) {
  return '<svg class="scribble" viewBox="0 0 600 30" preserveAspectRatio="none" aria-hidden="true"><path d="' + (path || 'M4 18 C 90 6, 190 26, 300 14 S 500 8, 596 18') + '"/></svg>';
}

// ---------- top menu ----------
function menuLinks(items) {
  return '<div class="dd"><div>' + items.map(function (i) {
    return '<a href="' + i[0] + '" data-nb="' + i[0] + '">' + i[1] + (i[2] === undefined ? '' : '<i>' + i[2] + '</i>') + '</a>';
  }).join('') + '</div></div>';
}
function menuItem(id, href, label, items) {
  return '<div class="pi"><a class="pi-link" data-menu="' + id + '" href="' + href + '" data-nb="' + href + '">' + label +
    (items ? ' <span aria-hidden="true">▾</span>' : '') + '</a>' + (items ? menuLinks(items) : '') + '</div>';
}
export function setMenu(id) {
  [].forEach.call(document.querySelectorAll('.pi-link'), function (a) {
    var on = a.getAttribute('data-menu') === id;
    a.classList.toggle('active', on);
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
}

function menuHtml() {
  function kinds(list) {
    return list.filter(function (c) { return ofCat(c).length; }).map(function (c) {
      return ['projects.html?type=' + c, CATS[c], ofCat(c).length];
    });
  }
  var client = kinds(CLIENT_CATS).concat([['projects.html?type=client', 'All client work', clientProjects.length]]);
  var own = kinds(OWN_CATS).concat([
    ['projects.html?type=own', 'All my projects', ownProjects.length],
    ['projects.html', 'Everything', projects.length]
  ]);
  return menuItem('home', 'index.html', 'Home') +
    menuItem('client', 'projects.html?type=client', 'Client work', client) +
    menuItem('own', 'projects.html?type=own', 'My projects', own) +
    menuItem('about', 'about.html', 'About', [
      ['about.html', 'About me'],
      ['about.html#experience', 'Experience &amp; study'],
      ['about.html#toolkit', 'Toolkit']
    ]) +
    menuItem('contact', 'contact.html', 'Contact');
}

// ---------- page furniture and the top bar ----------
function buildChrome() {
  var defs =
    '<svg class="svg-defs" aria-hidden="true"><defs>' +
    [['rough-1', 4], ['rough-2', 17], ['rough-3', 31]].map(function (f) {
      return '<filter id="' + f[0] + '" x="-4%" y="-8%" width="108%" height="116%"><feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="2" seed="' + f[1] + '" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="4.2" xChannelSelector="R" yChannelSelector="G"/></filter>';
    }).join('') +
    '<filter id="rough-s" x="-10%" y="-60%" width="120%" height="220%"><feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="9" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.2" xChannelSelector="R" yChannelSelector="G"/></filter>' +
    '</defs></svg>';
  var furniture = '<div class="margin-line" aria-hidden="true"></div><i class="hole" aria-hidden="true"></i><i class="hole" aria-hidden="true"></i><i class="hole" aria-hidden="true"></i>';

  var top =
    '<div class="top" id="topbar">' +
      '<a class="logo" href="index.html" data-nb="index.html">Muhit Kayeem<b>.</b></a>' +
      '<nav class="pill" id="menu" aria-label="Main">' + menuHtml() + '</nav>' +
      '<button class="menu-btn" id="menu-btn" type="button" aria-expanded="false" aria-controls="menu">Menu</button>' +
      '<button class="lswitch" id="theme-toggle" type="button" role="switch" aria-checked="true">' +
        '<span class="lswitch-label" id="lswitch-label">lights on</span>' +
        '<span class="lswitch-plate" aria-hidden="true"><span class="lswitch-slot"><span class="lswitch-lever"></span></span></span>' +
      '</button>' +
    '</div>';

  document.body.insertAdjacentHTML('afterbegin', defs + furniture + top);
}

// dropdowns open on hover and keyboard focus; the Menu button opens the whole list on small screens
function wireMenu() {
  var menu = document.getElementById('menu'), btn = document.getElementById('menu-btn');
  function close() { menu.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
  btn.addEventListener('click', function () {
    btn.setAttribute('aria-expanded', menu.classList.toggle('open') ? 'true' : 'false');
  });
  menu.addEventListener('click', function (e) {
    var a = e.target.closest('a');
    if (!a) return;
    close();
    a.closest('.pi').classList.add('shut');
    a.blur();
  });
  [].forEach.call(menu.querySelectorAll('.pi'), function (pi) {
    function open() { pi.classList.remove('shut'); }
    pi.addEventListener('mouseleave', open);
    pi.addEventListener('focusout', open);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    close();
    var pi = document.activeElement && document.activeElement.closest('.pi');
    if (pi) { document.activeElement.blur(); }
  });
}

// ---------- keep the big name inside its column, whichever title font is on ----------
function fitName() {
  [].forEach.call(document.querySelectorAll('.name'), function (el) {
    el.style.fontSize = '';
    var widest = 0;
    [].forEach.call(el.querySelectorAll('.write'), function (w) { widest = Math.max(widest, w.getBoundingClientRect().width); });
    var room = el.clientWidth;
    if (widest > room && room > 0) {
      el.style.fontSize = (parseFloat(getComputedStyle(el).fontSize) * room / widest * 0.98) + 'px';
    }
  });
}
function refit() {
  fitName();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitName);
  window.setTimeout(fitName, 500);
}

// A light switch: flips the theme with a short mechanical click.
// The click is synthesised (a noise tick plus a low thunk), so there is no audio file to load.
var audioCtx = null;
function switchSound(on) {
  try {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    audioCtx = audioCtx || new AC();
    var ctx = audioCtx, t = ctx.currentTime;
    var len = Math.floor(ctx.sampleRate * 0.035);
    var buf = ctx.createBuffer(1, len, ctx.sampleRate), data = buf.getChannelData(0);
    for (var i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    var tick = ctx.createBufferSource();
    tick.buffer = buf;
    var band = ctx.createBiquadFilter();
    band.type = 'bandpass'; band.frequency.value = on ? 3200 : 2100; band.Q.value = 1.2;
    var tickGain = ctx.createGain();
    tickGain.gain.value = 0.5;
    tick.connect(band); band.connect(tickGain); tickGain.connect(ctx.destination);
    tick.start(t);
    var thunk = ctx.createOscillator(), thunkGain = ctx.createGain();
    thunk.type = 'triangle';
    thunk.frequency.setValueAtTime(on ? 210 : 150, t);
    thunk.frequency.exponentialRampToValueAtTime(on ? 110 : 70, t + 0.07);
    thunkGain.gain.setValueAtTime(0.22, t);
    thunkGain.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
    thunk.connect(thunkGain); thunkGain.connect(ctx.destination);
    thunk.start(t); thunk.stop(t + 0.1);
  } catch (e) { /* no sound is fine */ }
}
function wireTheme() {
  var btn = document.getElementById('theme-toggle'), label = document.getElementById('lswitch-label');
  var current = theme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  function render() {
    var on = current === 'light';
    btn.setAttribute('aria-checked', on ? 'true' : 'false');
    btn.setAttribute('aria-label', 'Lights');
    label.textContent = on ? 'lights on' : 'lights off';
  }
  render();
  btn.addEventListener('click', function () {
    current = current === 'light' ? 'dark' : 'light';
    theme = current;
    root.setAttribute('data-theme', theme);
    switchSound(current === 'light');
    render();
    syncLinks();
  });
}

// the same footer on every page
function fillFooter() {
  [].forEach.call(document.querySelectorAll('.foot'), function (el) {
    el.innerHTML =
      '<div class="foot-id"><span class="logo">Muhit Kayeem<b>.</b></span><span>Backend-focused full-stack developer · Dhaka, Bangladesh</span>' +
        '<span class="foot-copy mono">© 2026 Muhit Rahman · All rights reserved. Code &amp; design may not be reused without written permission.</span></div>' +
      '<nav class="foot-links" aria-label="Elsewhere">' +
        '<a class="pen" href="mailto:senanovi908@gmail.com">Email</a>' +
        '<a class="pen" href="https://github.com/muhit-1" target="_blank" rel="noopener">GitHub <span class="arr arr-out">↗</span></a>' +
        '<a class="pen" href="https://www.linkedin.com/in/muhit-rahman/" target="_blank" rel="noopener">LinkedIn <span class="arr arr-out">↗</span></a>' +
      '</nav>' +
      '<a class="btn btn-sm sk" href="#top">Back to top <span class="arr arr-up">↑</span></a>';
  });
}

function wireReveal() {
  [].forEach.call(document.querySelectorAll('[data-stagger]'), function (group) {
    [].forEach.call(group.children, function (child, i) {
      child.setAttribute('data-reveal', '');
      child.style.setProperty('--d', (i * 0.07) + 's');
    });
  });
  var els = [].slice.call(document.querySelectorAll('[data-reveal]'));
  function settle(el) {
    // once revealed, drop the reveal rule so the element's own hover transitions take over
    var delay = parseFloat(el.style.getPropertyValue('--d')) || 0;
    window.setTimeout(function () { el.removeAttribute('data-reveal'); el.classList.remove('in'); }, 1000 + delay * 1000);
  }
  if (reduceMotion || !('IntersectionObserver' in window)) {
    els.forEach(function (el) { el.removeAttribute('data-reveal'); el.classList.add('seen'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in', 'seen');
      io.unobserve(entry.target);
      settle(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
  els.forEach(function (el) { io.observe(el); });
}

function wireTypewriter() {
  var el = document.getElementById('hero-tagline');
  if (!el || reduceMotion) return;
  var text = el.getAttribute('data-text');
  el.setAttribute('aria-label', text);
  el.innerHTML = '<span class="tw-typed" aria-hidden="true"></span><span class="tw-caret" aria-hidden="true"></span><span class="tw-rest" aria-hidden="true">' + text + '</span>';
  var typed = el.querySelector('.tw-typed'), rest = el.querySelector('.tw-rest'), caret = el.querySelector('.tw-caret');
  var i = 0;
  function step() {
    i++;
    typed.textContent = text.slice(0, i);
    rest.textContent = text.slice(i);
    if (i < text.length) window.setTimeout(step, 28 + Math.random() * 30);
    else window.setTimeout(function () { caret.classList.add('done'); }, 2400);
  }
  window.setTimeout(step, 300);
}

// TV: lofi player, starts only on click
function wireTv() {
  var tv = document.getElementById('tv'), set = document.getElementById('tv-set'), cap = document.getElementById('tv-cap');
  if (!tv) return;
  var tracks = [1, 2, 3].map(function (n) { return base + 'audio/lofi-piano-' + n + '.mp3'; });
  var index = 0;
  var audio = new Audio();
  audio.loop = true; audio.preload = 'none'; audio.volume = 0.06; audio.src = tracks[index];
  function render() {
    var playing = !audio.paused;
    tv.classList.toggle('playing', playing);
    set.querySelector('.tv-btn-toggle').setAttribute('aria-pressed', playing ? 'true' : 'false');
    cap.textContent = playing ? 'now playing: track ' + (index + 1) + ' of ' + tracks.length : 'click the TV for lofi piano';
  }
  function stop() { audio.pause(); audio.currentTime = 0; render(); }
  function toggle() { if (audio.paused) audio.play().catch(function () {}); else stop(); }
  function next() {
    var was = !audio.paused;
    index = (index + 1) % tracks.length;
    audio.src = tracks[index];
    if (was) audio.play().catch(function () {});
    render();
  }
  audio.addEventListener('play', render);
  audio.addEventListener('pause', render);
  set.addEventListener('click', function (e) {
    var btn = e.target.closest('.tv-btn');
    if (!btn) return toggle();
    var action = btn.getAttribute('data-action');
    if (action === 'stop') stop(); else if (action === 'next') next(); else toggle();
  });
}

// pencil trail (same as the live site)
function wireTrail() {
  if (reduceMotion || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  // tuned in the trail mockup: thicker ink that thins toward the tail and ends quickly
  var LIFE = 500, WIDTH = 3.5, HOLD = 0.15, TAPER = 0.6, pts = [], running = false, skipped = false;
  var canvas = document.createElement('canvas');
  canvas.className = 'pencil-trail';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.appendChild(canvas);
  var ctx = canvas.getContext('2d');
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  function resize() { canvas.width = window.innerWidth * dpr; canvas.height = window.innerHeight * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', function (e) {
    var now = performance.now(), last = pts[pts.length - 1];
    if (e.target && e.target.nodeType === 1 && getComputedStyle(e.target).cursor === 'pointer') { skipped = true; return; }
    if (last) { var dx = e.clientX - last.x, dy = e.clientY - last.y; if (dx * dx + dy * dy < 9) return; }
    pts.push({ x: e.clientX, y: e.clientY, t: now, brk: !last || skipped || now - last.t > 120, jx: (Math.random() - 0.5) * 1.6, jy: (Math.random() - 0.5) * 1.6 });
    skipped = false;
    if (!running) { running = true; requestAnimationFrame(frame); }
  }, { passive: true });
  function frame(now) {
    while (pts.length && now - pts[0].t > LIFE) pts.shift();
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    if (!pts.length) { running = false; return; }
    ctx.strokeStyle = getComputedStyle(root).getPropertyValue('--ink').trim() || '#1E2330';
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (var i = 1; i < pts.length; i++) {
      var p = pts[i], q = pts[i - 1];
      if (p.brk) continue;
      var f = (now - p.t) / LIFE;                     // 0 = fresh, 1 = gone
      if (f >= 1) continue;
      var tt = f <= HOLD ? 0 : (f - HOLD) / (1 - HOLD); // 0..1 across the tail
      var a = (1 - tt) * (1 - tt), w = WIDTH * (1 - TAPER * tt);
      ctx.globalAlpha = a * 0.55; ctx.lineWidth = Math.max(0.4, w);
      ctx.beginPath(); ctx.moveTo(q.x, q.y); ctx.lineTo(p.x, p.y); ctx.stroke();
      ctx.globalAlpha = a * 0.28; ctx.lineWidth = Math.max(0.3, w * 0.6);
      ctx.beginPath(); ctx.moveTo(q.x + q.jx, q.y + q.jy); ctx.lineTo(p.x + p.jx, p.y + p.jy); ctx.stroke();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  }
}

export function init(options) {
  buildChrome();
  setMenu(options.page);
  wireMenu();
  wireTheme();
  fillFooter();
  wireReveal();
  wireTypewriter();
  wireTv();
  wireTrail();
  syncLinks();
  refit();
  window.addEventListener('resize', fitName);
  // timer rather than animation frames, so the page still fills in if it loads in a background tab
  window.setTimeout(function () { root.classList.add('loaded'); }, 60);
}
