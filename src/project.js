// One project, chosen by its page name: project-<id>.html. Laid out like a store page so it reads in one view:
// the video and screenshots on the left, a panel with the cover, what it is, the problem and the stack on the right.
// The build writes one project-<id>.html per project (vite-seo.js) with its own head and a plain copy of the text
// for search engines; this script replaces that copy with the full page. On `npm run dev` the dev server maps
// project-<id>.html to project.html. Old project.html?p=<id> links are sent on to the new address.
import { init, checkSvg, scribble, reduceMotion } from './shared.js';
import { clientProjects, ownProjects, projects, isOwn, KIND_NAMES } from './data.js';
import { shotUrl, link, pageOf, outside, kindOf, kindIcon, tags } from './cards.js';

var base = import.meta.env.BASE_URL;
var query = new URLSearchParams(window.location.search);
if (query.get('p')) {
  var moved = 'project-' + encodeURIComponent(query.get('p')) + '.html';
  query.delete('p');
  window.location.replace(moved + (query.toString() ? '?' + query.toString() : '') + window.location.hash);
}
var named = window.location.pathname.match(/project-([\w-]+)\.html$/);
var id = named ? named[1] : null;
var found = projects.filter(function (x) { return x.id === id; })[0];
var p = found || ownProjects[0];
var set = isOwn(p) ? ownProjects : clientProjects;
var index = set.indexOf(p);
var side = isOwn(p) ? ['own', 'My projects'] : ['client', 'Client work'];
document.title = p.name + ' — Muhit Rahman Kayeem';

// the video first, when there is one, then the screenshots
var slides = (p.video ? [{ video: base + 'media/' + p.video + '.mp4', cap: 'Video tour' }] : [])
  .concat((p.shots || []).map(function (s) { return { img: shotUrl(s[0]), cap: s[1] }; }));
var many = slides.length > 1;

var buttons =
  (p.live ? outside(p.live, 'btn btn-orange sk', 'Open the live site') : '') +
  (p.play ? outside(p.play, 'btn ' + (p.live ? '' : 'btn-orange ') + 'sk', 'Google Play') : '') +
  (p.repo ? outside(p.repo, 'btn ' + (p.live || p.play ? '' : 'btn-orange ') + 'sk', 'View the code') : '');

function note(text) { return '<span' + (p.draft ? ' class="todo"' : '') + '>' + text + '</span>'; }

// the cover at the top of the panel: the card picture, or for an app (whose card picture is a tall phone) the first slide
var coverName = p.c === 'app' ? (p.shots && p.shots[0] && p.shots[0][0]) : (p.thumb || (p.shots && p.shots[0] && p.shots[0][0]));
function row(label, value) { return value ? '<div><dt>' + label + '</dt><dd>' + value + '</dd></div>' : ''; }

var info =
  '<aside class="pj-info" aria-label="About this project" data-reveal>' +
    (coverName ? '<div class="pj-cover"><img src="' + shotUrl(coverName) + '" alt=""></div>' : '') +
    '<p class="pj-built">' + note(p.built) + '</p>' +
    '<dl class="pj-facts">' +
      row('The problem', note(p.problem)) +
      row('Client', isOwn(p) ? '' : (p.who || '<span class="todo">name</span>')) +
      row('Type', KIND_NAMES[isOwn(p) ? p.kind : p.c]) +
      row('Status', '<span class="state">' + p.status + '</span>') +
    '</dl>' +
    '<div class="pj-stack"><h2>Built with</h2>' + tags(p) + '</div>' +
  '</aside>';

var features = !p.features ? '' :
  '<div class="does">' +
    '<div class="head" data-reveal><h2>What it does' + scribble() + '</h2></div>' +
    '<ul class="feat" data-stagger>' + p.features.map(function (f) {
      return '<li class="check">' + checkSvg() + '<span><strong><span class="lbl">' + f[0] + '</span></strong><em>' + f[1] + '</em></span></li>';
    }).join('') + '</ul>' +
  '</div>';

function neighbour(other, label, cls) {
  return '<a class="' + cls + '" ' + link(pageOf(other)) + '>' +
    kindIcon(kindOf(other)) +
    '<span><small>' + label + '</small><strong><span class="title-hl">' + other.name + '</span></strong><em>' + other.status + '</em></span>' +
  '</a>';
}

document.getElementById('project').innerHTML =
  (id && !found ? '<p class="notfound">No project matches that link, so here is ' + p.name + '. <a class="pen" ' + link('projects.html') + '>See all projects <span class="arr">→</span></a></p>' : '') +
  '<header class="pj-head" id="top">' +
    '<div>' +
      '<div class="crumb">' +
        '<a class="pen" ' + link('projects.html?type=' + side[0]) + '><span class="arr arr-back">←</span> ' + side[1] + '</a>' +
        '<span class="mono">Project ' + (index + 1) + ' of ' + set.length + '</span>' +
      '</div>' +
      '<h1 class="pj-title"><span class="write">' + p.name + '</span></h1>' +
    '</div>' +
    (buttons ? '<div class="btn-row" data-in style="--d:.5s">' + buttons + '</div>' : '') +
  '</header>' +

  '<div class="pj-main">' +
  '<div class="stagebox" data-reveal>' +
    '<span class="tape" aria-hidden="true"></span>' +
    '<div class="stage" id="stage">' +
      '<div id="slide"></div>' +
      (many ? '<button type="button" class="arrow-btn prev" id="prev" aria-label="Previous screenshot">←</button>' +
        '<button type="button" class="arrow-btn next" id="next" aria-label="Next screenshot">→</button>' : '') +
    '</div>' +
    (slides.length ? '<div class="capline"><p id="cap" aria-live="polite"></p>' + (many ? '<span class="mono" id="count"></span>' : '') + '</div>' : '') +
    (many ? '<div class="strip" id="strip">' + slides.map(function (s, i) {
      return '<button type="button" class="th" data-i="' + i + '" aria-label="' + s.cap + '">' +
        (s.video ? '▶ video' : '<img src="' + s.img + '" alt="" loading="lazy">') + '</button>';
    }).join('') + '</div>' : '') +
  '</div>' +
  info +
  '</div>' +

  features +

  '<nav class="pjnav" aria-label="Other projects" data-reveal>' +
    neighbour(set[(index - 1 + set.length) % set.length], '← Previous project', 'pjnav-prev') +
    neighbour(set[(index + 1) % set.length], 'Next project →', 'pjnav-next') +
  '</nav>' +

  '<footer class="foot"></footer>';

// ---------- the screenshot viewer ----------
var holder = document.getElementById('slide');
var at = 0;

// clip controls: the promo videos are silent, so there is play/pause and full screen only
function wireClip() {
  var clip = document.getElementById('clip');
  var play = document.getElementById('clip-play');
  var full = document.getElementById('clip-full'), bar = document.getElementById('clip-bar');
  function render() {
    play.textContent = clip.paused ? 'Play' : 'Pause';
  }
  function toggle() { if (clip.paused) clip.play().catch(function () {}); else clip.pause(); }
  play.addEventListener('click', toggle);
  clip.addEventListener('click', toggle);
  full.addEventListener('click', function () {
    var go = clip.requestFullscreen || clip.webkitRequestFullscreen || clip.webkitEnterFullscreen;
    if (go) go.call(clip);
  });
  clip.addEventListener('play', render);
  clip.addEventListener('pause', render);
  clip.addEventListener('timeupdate', function () {
    if (clip.duration) bar.style.transform = 'scaleX(' + (clip.currentTime / clip.duration) + ')';
  });
  render();
}

function show(i) {
  at = (i + slides.length) % slides.length;
  var s = slides[at];
  if (s.video) {
    var poster = (p.shots && p.shots.length) ? ' poster="' + shotUrl(p.shots[0][0]) + '"' : '';
    holder.innerHTML =
      '<video id="clip" src="' + s.video + '"' + poster + (reduceMotion ? '' : ' autoplay') + ' muted loop playsinline></video>' +
      '<span class="vbar" aria-hidden="true"><i id="clip-bar"></i></span>' +
      '<div class="vctl">' +
        '<button type="button" class="vbtn" id="clip-play">Play</button>' +
        '<button type="button" class="vbtn" id="clip-full">Full screen</button>' +
      '</div>';
    // set the property too: some browsers ignore the attribute on injected video
    holder.querySelector('video').muted = true;
    wireClip();
  } else {
    holder.innerHTML = '<img src="' + s.img + '" alt="' + p.name + ': ' + s.cap + '">';
  }
  document.getElementById('cap').textContent = s.cap;
  if (!many) return;
  document.getElementById('count').textContent = (at + 1) + ' / ' + slides.length;
  var strip = document.getElementById('strip');
  [].forEach.call(strip.children, function (t, k) {
    t.setAttribute('aria-current', k === at ? 'true' : 'false');
    if (k === at) strip.scrollLeft = t.offsetLeft - strip.offsetLeft - strip.clientWidth / 2 + t.clientWidth / 2;
  });
}

if (!slides.length) {
  holder.innerHTML = '<div class="screen"><div>' + kindIcon(kindOf(p)) + 'screenshots coming soon</div></div>';
} else {
  show(0);
}

if (many) {
  document.getElementById('prev').addEventListener('click', function () { show(at - 1); });
  document.getElementById('next').addEventListener('click', function () { show(at + 1); });
  document.getElementById('strip').addEventListener('click', function (e) {
    var t = e.target.closest('.th');
    if (t) show(Number(t.getAttribute('data-i')));
  });
  window.addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey || /^(VIDEO|INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
    if (e.key === 'ArrowLeft') show(at - 1);
    if (e.key === 'ArrowRight') show(at + 1);
  });
  var startX = null, stage = document.getElementById('stage');
  stage.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener('touchend', function (e) {
    if (startX === null) return;
    var moved = e.changedTouches[0].clientX - startX;
    if (Math.abs(moved) > 45) show(at + (moved < 0 ? 1 : -1));
    startX = null;
  });
}

init({ page: side[0] });
