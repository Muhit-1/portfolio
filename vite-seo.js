// Search-engine pieces made from src/data.js at build time:
//   - one project-<id>.html per project, copied from the built project.html, with its own title, description,
//     canonical address, social preview tags, structured data and a plain copy of the project's text in the page
//   - sitemap.xml listing the four main pages and every project page
// On `npm run dev` the dev server maps project-<id>.html to project.html, so the same links work there.
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { projects, isOwn, KIND_NAMES } from './src/data.js';

// the live address, with the trailing slash; change it here (and in public/robots.txt) if the site moves
export const SITE = 'https://muhit-1.github.io/portfolio/';
const NAME = 'Muhit Rahman Kayeem';
const MAIN_PAGES = ['', 'projects.html', 'about.html', 'contact.html'];

function esc(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
// JSON inside <script>: a "</script>" in the text must not end the block
function jsonLd(data) {
  return '<script type="application/ld+json">' + JSON.stringify(data).replace(/</g, '\\u003c') + '</script>';
}
export function projectFile(p) { return 'project-' + p.id + '.html'; }

function cover(p) { return p.shots && p.shots.length ? p.shots[0] : null; }

function head(p) {
  const url = SITE + projectFile(p);
  const title = p.name + ' — ' + NAME;
  const description = (isOwn(p) ? '' : 'Client work for ' + p.who.replace(/\.$/, '') + '. ') + p.built;
  const shot = cover(p);
  const image = shot ? SITE + 'img/shots/' + shot[0] + '.jpg' : SITE + 'img/og.png';
  const list = isOwn(p) ? ['My projects', 'own'] : ['Client work', 'client'];
  const work = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: p.name,
    description: p.built,
    abstract: p.problem,
    url,
    image,
    genre: KIND_NAMES[isOwn(p) ? p.kind : p.c],
    keywords: p.tech.join(', '),
    creator: { '@type': 'Person', '@id': SITE + '#person', name: NAME, url: SITE },
  };
  if (!isOwn(p)) work.sourceOrganization = { '@type': 'Organization', name: p.who };
  if (p.live || p.play || p.repo) work.sameAs = [p.live, p.play, p.repo].filter(Boolean);
  const crumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: list[0], item: SITE + 'projects.html?type=' + list[1] },
      { '@type': 'ListItem', position: 3, name: p.name, item: url },
    ],
  };
  return [
    '<title>' + esc(title) + '</title>',
    '<meta name="description" content="' + esc(description) + '">',
    '<link rel="canonical" href="' + url + '">',
    '<meta property="og:type" content="article">',
    '<meta property="og:site_name" content="' + NAME + '">',
    '<meta property="og:title" content="' + esc(title) + '">',
    '<meta property="og:description" content="' + esc(description) + '">',
    '<meta property="og:url" content="' + url + '">',
    '<meta property="og:image" content="' + image + '">',
    shot ? '<meta property="og:image:width" content="1600">\n<meta property="og:image:height" content="900">' : '',
    '<meta property="og:image:alt" content="' + esc(p.name + (shot ? ': ' + shot[1] : '')) + '">',
    '<meta name="twitter:card" content="summary_large_image">',
    jsonLd(work),
    jsonLd(crumbs),
  ].filter(Boolean).join('\n');
}

// the project's text as plain HTML, for search engines and anyone without JavaScript;
// project.js replaces it with the full page (and a class set in <head> keeps it from flashing first)
function body(p, i, set) {
  const list = isOwn(p) ? ['My projects', 'own'] : ['Client work', 'client'];
  const shot = cover(p);
  const prev = set[(i - 1 + set.length) % set.length], next = set[(i + 1) % set.length];
  const out = [
    ['Live site', p.live], ['Google Play', p.play], ['Source code', p.repo],
  ].filter((l) => l[1]).map((l) => '<li><a href="' + esc(l[1]) + '" rel="noopener">' + l[0] + '</a></li>');
  return '<article class="pj-static">' +
    '<p><a href="projects.html?type=' + list[1] + '">' + list[0] + '</a></p>' +
    '<h1>' + esc(p.name) + '</h1>' +
    '<p>' + esc(p.built) + '</p>' +
    '<dl>' +
      '<dt>The problem</dt><dd>' + esc(p.problem) + '</dd>' +
      (isOwn(p) ? '' : '<dt>Client</dt><dd>' + esc(p.who) + '</dd>') +
      '<dt>Type</dt><dd>' + esc(KIND_NAMES[isOwn(p) ? p.kind : p.c]) + '</dd>' +
      '<dt>Status</dt><dd>' + esc(p.status) + '</dd>' +
    '</dl>' +
    '<h2>Built with</h2><ul>' + p.tech.map((t) => '<li>' + esc(t) + '</li>').join('') + '</ul>' +
    (p.features ? '<h2>What it does</h2><ul>' + p.features.map((f) =>
      '<li><strong>' + esc(f[0]) + '</strong> ' + esc(f[1]) + '</li>').join('') + '</ul>' : '') +
    (out.length ? '<ul>' + out.join('') + '</ul>' : '') +
    (shot ? '<img src="img/shots/' + shot[0] + '.jpg" alt="' + esc(p.name + ': ' + shot[1]) + '" width="1600" height="900" loading="lazy">' : '') +
    '<nav aria-label="Other projects"><a href="' + projectFile(prev) + '">Previous: ' + esc(prev.name) + '</a> · ' +
      '<a href="' + projectFile(next) + '">Next: ' + esc(next.name) + '</a></nav>' +
  '</article>';
}

function sitemap() {
  const urls = MAIN_PAGES.map((page) => SITE + page).concat(projects.map((p) => SITE + projectFile(p)));
  return '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map((u) => '  <url><loc>' + esc(u) + '</loc></url>').join('\n') + '\n</urlset>\n';
}

export default function seo() {
  let outDir = 'dist';
  return {
    name: 'portfolio-seo',
    configResolved(config) { outDir = resolve(config.root, config.build.outDir); },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const m = req.url && req.url.match(/^\/project-[\w-]+\.html(\?.*)?$/);
        if (m) req.url = '/project.html' + (m[1] || '');
        next();
      });
    },
    // runs after Vite has written dist/, so project.html already points at the built CSS and JS
    writeBundle() {
      const template = readFileSync(resolve(outDir, 'project.html'), 'utf8');
      const start = template.indexOf('<!-- seo:start -->'), end = template.indexOf('<!-- seo:end -->');
      if (start < 0 || end < 0) throw new Error('project.html is missing its <!-- seo:start --> / <!-- seo:end --> markers');
      const mark = '<main id="project">';
      if (template.indexOf(mark) < 0) throw new Error('project.html is missing <main id="project">');
      const groups = [projects.filter((p) => !isOwn(p)), projects.filter(isOwn)];
      for (const set of groups) {
        set.forEach((p, i) => {
          const html = template.slice(0, start) + head(p) + template.slice(end + '<!-- seo:end -->'.length);
          writeFileSync(resolve(outDir, projectFile(p)), html.replace(mark, mark + '\n' + body(p, i, set)));
        });
      }
      writeFileSync(resolve(outDir, 'sitemap.xml'), sitemap());
    },
  };
}
