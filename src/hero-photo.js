// The hero portrait, built in code from one plain photo: a print on orange paper with a paperclip.
// It tilts toward the cursor, and a click (or the "flip it over" button) turns it over to a note on the back.
// Swap the photo by replacing public/img/portrait.webp; the frame, paper and clip are all drawn here and in style.css.
import { reduceMotion } from './shared.js';

var hp = document.getElementById('hp');
var scene = document.getElementById('hp-scene');

if (hp && scene) {
  var src = import.meta.env.BASE_URL + 'img/portrait.webp';
  var clipPath = 'M15 34 V92 a8 8 0 0 0 16 0 V22 a12 12 0 0 0 -24 0 V98 a15 15 0 0 0 30 0 V40';

  scene.innerHTML =
    '<span class="hpA-paper" aria-hidden="true"></span>' +
    '<div class="hpA-tilt">' +
      '<div class="hpA-print" id="hp-print">' +
        '<div class="hpA-face hpA-front">' +
          '<div class="hpA-photo"><img src="' + src + '" alt="Portrait of Muhit Rahman Kayeem" width="1254" height="1254"><span class="hpA-sheen" aria-hidden="true"></span></div>' +
          '<p class="hpA-cap" aria-hidden="true">Muhit, Dhaka</p>' +
        '</div>' +
        '<div class="hpA-face hpA-back" aria-hidden="true">' +
          '<p>Backend-focused full-stack developer.</p>' +
          '<p>Based in Dhaka, open to remote work.</p>' +
          '<p class="hpA-sig">M.</p>' +
        '</div>' +
      '</div>' +
      '<svg class="hpA-clip" viewBox="0 0 44 120" aria-hidden="true"><path d="' + clipPath + '"/><path d="' + clipPath + '"/></svg>' +
    '</div>' +
    '<button type="button" class="hp-act" id="hp-act" aria-pressed="false">flip it over</button>';

  // follow the cursor: --mx and --my run from -1 to 1 across the photo
  var settle;
  function move(e) {
    if (reduceMotion) return;
    var r = scene.getBoundingClientRect();
    var x = e.clientX - r.left, y = e.clientY - r.top;
    hp.style.setProperty('--mx', (x / r.width * 2 - 1).toFixed(3));
    hp.style.setProperty('--my', (y / r.height * 2 - 1).toFixed(3));
    hp.style.setProperty('--sx', (130 - x / r.width * 160).toFixed(1) + '%');
    hp.classList.add('moving');
    window.clearTimeout(settle);
    settle = window.setTimeout(function () { hp.classList.remove('moving'); }, 140);
  }
  scene.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'touch') { hp.classList.add('on'); move(e); } });
  scene.addEventListener('pointermove', function (e) { if (e.pointerType !== 'touch') move(e); });
  scene.addEventListener('pointerleave', function () {
    hp.classList.remove('on', 'moving');
    hp.style.setProperty('--mx', 0);
    hp.style.setProperty('--my', 0);
  });

  // flip the print over and back; on a phone a tap on the print does it
  var act = document.getElementById('hp-act');
  function flip() {
    var on = hp.classList.toggle('flipped');
    act.setAttribute('aria-pressed', on ? 'true' : 'false');
    act.textContent = on ? 'turn it back' : 'flip it over';
  }
  act.addEventListener('click', flip);
  document.getElementById('hp-print').addEventListener('click', flip);
}
