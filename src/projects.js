// Project lists: all, client work or my own (each with its kinds), chosen by ?type=
import { init, setMenu, syncLinks } from './shared.js';
import { CATS, CLIENT_CATS, OWN_CATS, projects, clientProjects, ownProjects, ofCat } from './data.js';
import { row, link } from './cards.js';

var VIEWS = {
  all: { title: 'All projects', lede: 'Each one starts with a problem.', menu: '' },
  client: { title: 'Client work', lede: 'Problems clients brought to me, and what I built to solve them.', menu: 'client' },
  own: { title: 'My projects', lede: 'Problems I ran into, and what I built to solve them.', menu: 'own' }
};

function read(search) {
  var type = new URLSearchParams(search).get('type');
  if (type === 'client' || type === 'own') return { view: type, cat: null };
  if (CLIENT_CATS.indexOf(type) > -1) return { view: 'client', cat: type };
  if (OWN_CATS.indexOf(type) > -1) return { view: 'own', cat: type };
  return { view: 'all', cat: null };
}

function grid(list) { return '<div class="plist" data-stagger>' + list.map(row).join('') + '</div>'; }
function group(title, list) { return '<div class="group-h"><h2>' + title + '</h2></div>' + grid(list); }

function tab(view, label, count, current) {
  var href = 'projects.html' + (view === 'all' ? '' : '?type=' + view);
  return '<a class="ttab' + (current === view ? ' active" aria-current="true' : '') + '" ' + link(href) + '>' + label + ' <small>' + count + '</small></a>';
}
function chip(view, cat, current) {
  var href = 'projects.html?type=' + (cat || view);
  return '<a class="schip" aria-current="' + (current === cat) + '" ' + link(href) + '>' + (cat ? CATS[cat] : 'Everything') + '</a>';
}

function render() {
  var state = read(window.location.search), view = VIEWS[state.view];
  var count = state.view === 'client' ? clientProjects.length : state.view === 'own' ? ownProjects.length : projects.length;
  document.title = view.title + ' — Muhit Rahman Kayeem';
  document.getElementById('list-title').textContent = view.title;
  document.getElementById('count-note').textContent = count + ' so far';
  document.getElementById('list-lede').textContent = view.lede;
  document.getElementById('filters').innerHTML =
    tab('all', 'All', projects.length, state.view) +
    tab('client', 'Client work', clientProjects.length, state.view) +
    tab('own', 'My projects', ownProjects.length, state.view);
  var kinds = (state.view === 'client' ? CLIENT_CATS : state.view === 'own' ? OWN_CATS : []).filter(function (c) { return ofCat(c).length; });
  document.getElementById('kinds').innerHTML = kinds.length > 1
    ? [null].concat(kinds).map(function (c) { return chip(state.view, c, state.cat); }).join('') : '';
  document.getElementById('lists').innerHTML =
    state.view === 'all' ? group('Client work', clientProjects) + group('My projects', ownProjects)
      : grid(state.cat ? ofCat(state.cat) : state.view === 'own' ? ownProjects : clientProjects);
  return view;
}

var first = render();
init({ page: first.menu });

// the tabs and chips swap the list in place; the address still says which one is open
document.getElementById('list-head').addEventListener('click', function (e) {
  var a = e.target.closest('a.ttab, a.schip');
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  window.history.pushState(null, '', a.getAttribute('href'));
  redraw(a.getAttribute('data-nb'));
});
window.addEventListener('popstate', function () { redraw(); });

function redraw(focus) {
  var view = render();
  setMenu(view.menu);
  syncLinks();
  [].forEach.call(document.querySelectorAll('#lists .prow'), function (el, i) {
    el.style.animationDelay = (i * 0.05) + 's';
    el.classList.add('pop');
  });
  if (focus) {
    var el = document.querySelector('#list-head a[data-nb="' + focus + '"]');
    if (el) el.focus({ preventScroll: true });
  }
}
