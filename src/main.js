// Home: the hero is in index.html; the two work chapters are built here.
import { init } from './shared.js';
import { CATS, projects, clientProjects, ownProjects, ofCat } from './data.js';
import { card, link } from './cards.js';

function sub(title, count, href) {
  return '<div class="sub"><h4>' + title + ' <small>' + count + '</small></h4>' +
    '<a class="pen" ' + link(href) + '>See all <span class="arr">→</span></a></div>';
}
function group(title, list, href) {
  if (!list.length) return '';
  return sub(title, list.length, href) + '<div class="grid3" data-stagger>' + list.slice(0, 3).map(card).join('') + '</div>';
}
function more(label, count, href, cls) {
  return '<a class="btn ' + cls + ' sk" ' + link(href) + '>' + label + ' (' + count + ') <span class="arr">→</span></a>';
}

// journal and business software share one group, named after whatever it holds.
// Only projects whose main kind is one of these: an app also listed as business software is already in Apps.
var other = clientProjects.filter(function (p) { return p.c === 'journal' || p.c === 'system'; });
var otherKinds = ['journal', 'system'].filter(function (c) { return other.some(function (p) { return p.c === c; }); });
var otherTitle = otherKinds.map(function (c) { return CATS[c]; }).join(' and ');
var otherHref = otherKinds.length === 1 ? 'projects.html?type=' + otherKinds[0] : 'projects.html?type=client';

document.getElementById('chapters').innerHTML =
  '<div class="chapter client">' +
    '<span class="tape" aria-hidden="true"></span>' +
    '<div class="ch-h"><h3>Work I did for clients</h3><p>I built these for them. The client\'s name is on each one.</p></div>' +
    group(CATS.web, ofCat('web'), 'projects.html?type=web') +
    group(CATS.app, ofCat('app'), 'projects.html?type=app') +
    group(otherTitle, other, otherHref) +
    '<div class="ch-foot">' + more('See all client work', clientProjects.length, 'projects.html?type=client', 'btn-orange') + '</div>' +
  '</div>' +
  '<div class="chapter mine">' +
    '<span class="tape" aria-hidden="true"></span>' +
    '<div class="ch-h"><h3>My own projects</h3><p>Problems I ran into, and what I built to solve them.</p></div>' +
    '<div class="grid3" data-stagger>' + ownProjects.slice(0, 6).map(card).join('') + '</div>' +
    '<div class="ch-foot">' + more('See all my projects', ownProjects.length, 'projects.html?type=own', 'btn-orange') + '</div>' +
  '</div>' +
  '<div class="all">' + more('See all projects', projects.length, 'projects.html', 'btn-ink') + '</div>';

init({ page: 'home' });
