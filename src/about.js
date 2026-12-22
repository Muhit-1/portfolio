// About: the text and timeline are in about.html; the "What I do" ticks are built here.
import { init, checkSvg } from './shared.js';

var skills = ['Backend APIs with Node.js and NestJS', 'React front ends', 'Websites with WordPress', 'Android apps', 'Self-hosted CI/CD'];
document.getElementById('checks').innerHTML = skills.map(function (s) {
  return '<li class="check">' + checkSvg() + '<span><span class="lbl">' + s + '</span></span></li>';
}).join('');

init({ page: 'about' });
