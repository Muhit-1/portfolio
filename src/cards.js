// Pieces used to draw a project: the taped picture frame, the card and the list row.
import { isOwn } from './data.js';

var base = import.meta.env.BASE_URL;

export function shotUrl(name) { return base + 'img/shots/' + name + '.jpg'; }
export function link(href) { return 'href="' + href + '" data-nb="' + href + '"'; }
export function pageOf(p) { return 'project-' + p.id + '.html'; }
export function outside(href, cls, inner) {
  return '<a class="' + cls + '" href="' + href + '" target="_blank" rel="noopener">' + inner + ' <span class="arr arr-out">↗</span></a>';
}

var ICONS = {
  web: '<path d="M5 10h38v28H5zM5 18h38"/>',
  app: '<rect x="14" y="4" width="20" height="40" rx="5"/><path d="M21 38h6"/>',
  win: '<path d="M5 8h38v30H5zM5 16h38M17 44h14"/>',
  book: '<path d="M10 6h28v36H10zM16 6v36M22 16h10M22 23h10"/>'
};
export function kindOf(p) { return p.c === 'app' ? 'app' : p.c === 'journal' ? 'book' : p.win ? 'win' : 'web'; }
export function kindIcon(kind) { return '<svg class="doodle" viewBox="0 0 48 48" aria-hidden="true">' + ICONS[kind] + '</svg>'; }

// a project's picture, or a drawn stand-in until there is one
export function frame(p) {
  var kind = kindOf(p);
  var picture = p.thumb ? '<img src="' + shotUrl(p.thumb) + '" alt="' + p.name + ' screen" loading="lazy">' : '';
  var tape = '<span class="tape" aria-hidden="true"></span>';
  if (kind === 'app') {
    return '<div class="fr">' + tape + '<div class="ph-wrap"><div class="phone"><div class="screen">' +
      (picture || '<div>' + kindIcon(kind) + '</div>') + '</div></div></div></div>';
  }
  return '<div class="fr">' + tape + '<div class="screen">' + (picture || '<div>' + kindIcon(kind) + 'screenshot soon</div>') + '</div></div>';
}

export function title(p) { return p.draft ? '<span class="todo">' + p.name + '</span>' : '<span class="title-hl">' + p.name + '</span>'; }
export function clientLine(p) { return isOwn(p) ? '' : '<div class="who">Client: ' + (p.who || '<span class="todo">name</span>') + '</div>'; }
export function tags(p) { return '<ul class="tags">' + p.tech.map(function (t) { return '<li class="tag">' + t + '</li>'; }).join('') + '</ul>'; }
function story(p) {
  var cls = p.draft ? ' class="todo"' : '';
  return '<dl class="story"><div><dt>The problem</dt><dd><span' + cls + '>' + p.problem + '</span></dd></div>' +
    '<div><dt>What I built</dt><dd><span' + cls + '>' + p.built + '</span></dd></div></dl>';
}

// home page: a compact card
export function card(p, big) {
  return '<article class="wcard' + (big ? ' big' : '') + '">' +
    '<a class="frame-link" ' + link(pageOf(p)) + ' tabindex="-1" aria-hidden="true">' + frame(p) + '</a>' +
    clientLine(p) +
    '<h4><a ' + link(pageOf(p)) + '>' + title(p) + '</a></h4>' +
    (big ? story(p) : '<p class="sum">' + p.built + '</p>') +
    '<div class="meta">' + tags(p) + '<span class="state">' + p.status + '</span></div>' +
  '</article>';
}

// list pages: a wider row with its links
export function row(p) {
  var links = '<a class="pen" ' + link(pageOf(p)) + '>Open project <span class="arr">→</span></a>' +
    (p.live ? outside(p.live, 'pen', 'Live site') : '') +
    (p.repo ? outside(p.repo, 'pen', 'GitHub') : '') +
    (p.play ? outside(p.play, 'pen', 'Google Play') : '');
  return '<article class="prow">' +
    '<div class="p-top">' +
      '<a class="frame-link" ' + link(pageOf(p)) + ' tabindex="-1" aria-hidden="true">' + frame(p) + '</a>' +
      '<div>' + clientLine(p) + '<h3><a ' + link(pageOf(p)) + '>' + title(p) + '</a></h3><span class="state">' + p.status + '</span></div>' +
    '</div>' +
    story(p) + tags(p) +
    '<div class="links">' + links + '</div>' +
  '</article>';
}
