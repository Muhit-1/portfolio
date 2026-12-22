// Home: the hero is in index.html (its portrait is drawn by hero-photo.js); the two work chapters are built here.
import { init } from './shared.js';
import './hero-photo.js';
import { projects, clientProjects, ownProjects } from './data.js';
import { card, link } from './cards.js';

// A few picked projects per chapter, by id from data.js: the first gets the wide card, the next two sit side by side.
// Change these to feature other work; everything else is one click away on the projects page.
var PICKS = {
  client: ['durvich', 'vaaii', 'medilog24'],
  own: ['crisis-compass', 'book-donate', 'finance-books']
};
function picks(ids) {
  return ids.map(function (id) { return projects.filter(function (p) { return p.id === id; })[0]; })
    .filter(Boolean)   // a draft is left out of the production build
    .map(function (p, i) { return card(p, i === 0); }).join('');
}
function more(label, count, href) {
  return '<a class="btn btn-orange sk" ' + link(href) + '>' + label + ' (' + count + ') <span class="arr">→</span></a>';
}

document.getElementById('chapters').innerHTML =
  '<div class="chapter client">' +
    '<span class="tape" aria-hidden="true"></span>' +
    '<div class="ch-h"><h3>Work I did for clients</h3><p>Three picks. The client\'s name is on each one.</p></div>' +
    '<div class="feat-grid" data-stagger>' + picks(PICKS.client) + '</div>' +
    '<div class="ch-foot">' + more('See all client work', clientProjects.length, 'projects.html?type=client') + '</div>' +
  '</div>' +
  '<div class="chapter mine">' +
    '<span class="tape" aria-hidden="true"></span>' +
    '<div class="ch-h"><h3>My projects</h3><p>Problems I ran into, and what I built to solve them.</p></div>' +
    '<div class="feat-grid" data-stagger>' + picks(PICKS.own) + '</div>' +
    '<div class="ch-foot">' + more('See all my projects', ownProjects.length, 'projects.html?type=own') + '</div>' +
  '</div>';

init({ page: 'home' });
