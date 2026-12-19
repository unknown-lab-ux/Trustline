/* ==========================================================
   TRUSTLINE INTERIOR & WOOD WORKS - SCRIPT.JS
   ========================================================== */


/* ---------- 1. SETTINGS (EDIT HERE) ---------- */
const WA_NUMBER = '923247813010';
const WA_DEFAULT = 'Assalam o Alaikum, I want a quote from Trustline Interior and Wood Works.';

document.documentElement.classList.add('js');


/* ---------- 2. WHATSAPP LINKS ---------- */
document.querySelectorAll('[data-wa]').forEach(function (link) {
  const message = link.dataset.wa || WA_DEFAULT;
  link.href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(message);
  link.target = '_blank';
  link.rel = 'noopener';
});


/* ---------- 3. NAVBAR & MOBILE MENU ---------- */
const nav = document.getElementById('nav');
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');

function onScroll() {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}

function setMenu(open) {
  menu.classList.toggle('open', open);
  burger.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', String(open));
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

burger.addEventListener('click', function () {
  setMenu(!menu.classList.contains('open'));
});

menu.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', function () {
    setMenu(false);
  });
});


/* ---------- 4. SCROLL REVEAL ---------- */
const revealObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.rv').forEach(function (el, i) {
  el.style.animationDelay = (i % 3) * 0.12 + 's';
  revealObserver.observe(el);
});


/* ---------- 5. MARQUEE (REPEAT ITEMS FOR A SEAMLESS LOOP) ---------- */
const track = document.getElementById('track');
track.innerHTML += track.innerHTML;
track.innerHTML += track.innerHTML;


/* ---------- 6. STAT COUNTERS (COUNT UP EVERY TIME THE SECTION ENTERS THE SCREEN) ---------- */
const statNums = document.querySelectorAll('[data-count]');

function runCount(el) {
  const end = Number(el.dataset.count);
  const suffix = el.dataset.suffix || '';
  const begin = performance.now();
  const duration = 2000;

  cancelAnimationFrame(el.raf);

  function tick(now) {
    const p = Math.min((now - begin) / duration, 1);
    el.textContent = Math.floor(end * (1 - Math.pow(1 - p, 3))) + suffix;
    if (p < 1) el.raf = requestAnimationFrame(tick);
  }

  el.raf = requestAnimationFrame(tick);
}

const statsObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    statNums.forEach(function (el) {
      if (entry.isIntersecting) {
        runCount(el);
      } else {
        cancelAnimationFrame(el.raf);
        el.textContent = '0';
      }
    });
  });
}, { threshold: 0.35 });

statsObserver.observe(document.querySelector('.stats'));


/* ---------- 7. SERVICE CARDS (CLICK KEEPS THE GOLD BORDER) ---------- */
const cards = document.querySelectorAll('.card');

cards.forEach(function (card) {
  function toggle() {
    const wasActive = card.classList.contains('active');
    cards.forEach(function (c) { c.classList.remove('active'); });
    if (!wasActive) card.classList.add('active');
  }

  card.addEventListener('click', toggle);
  card.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle();
    }
  });
});


/* ---------- 8. GALLERY SLIDESHOW ---------- */
const slides = document.querySelectorAll('.slide');
const counter = document.getElementById('count');
const playBtn = document.getElementById('play');
const slidesBox = document.getElementById('slides');

let current = 0;
let playing = true;
let timer = null;

function pad(n) {
  return String(n).padStart(2, '0');
}

function show(n) {
  slides[current].classList.remove('on');
  current = (n + slides.length) % slides.length;
  slides[current].classList.add('on');
  counter.textContent = pad(current + 1) + ' / ' + pad(slides.length);
  syncUI();
}

function stopAuto() {
  clearInterval(timer);
}

function startAuto() {
  stopAuto();
  timer = setInterval(function () { show(current + 1); }, 6000);
}

function go(step) {
  show(current + step);
  if (playing) startAuto();
}

document.getElementById('next').addEventListener('click', function () { go(1); });
document.getElementById('prev').addEventListener('click', function () { go(-1); });

playBtn.addEventListener('click', function () {
  playing = !playing;
  if (playing) startAuto(); else stopAuto();
  playBtn.innerHTML = playing ? '<i class="fa-solid fa-pause"></i>' : '<i class="fa-solid fa-play"></i>';
  playBtn.setAttribute('aria-label', playing ? 'Pause slideshow' : 'Play slideshow');
});

/* swipe on phones */
let touchX = 0;

slidesBox.addEventListener('touchstart', function (e) {
  touchX = e.changedTouches[0].clientX;
}, { passive: true });

slidesBox.addEventListener('touchend', function (e) {
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
}, { passive: true });

startAuto();


/* ---------- 9. GALLERY UPGRADE (THUMBNAILS, PROGRESS, STAMP, KEYBOARD) ---------- */
const showBox = document.getElementById('show');
const thumbBox = document.createElement('div');
const stamp = document.createElement('span');
const prog = document.createElement('div');

thumbBox.className = 'thumbs';
stamp.className = 'stamp';
prog.className = 'prog';
prog.innerHTML = '<i></i>';

slidesBox.appendChild(stamp);
showBox.appendChild(prog);
showBox.appendChild(thumbBox);

slides.forEach(function (slide, i) {
  const btn = document.createElement('button');
  const im = document.createElement('img');

  im.src = slide.querySelector('img').getAttribute('src');
  im.alt = '';
  im.loading = 'lazy';

  btn.setAttribute('aria-label', 'Show photo ' + (i + 1));
  btn.appendChild(im);
  btn.addEventListener('click', function () {
    show(i);
    if (playing) startAuto();
  });
  thumbBox.appendChild(btn);
});

function restartProgress() {
  const bar = prog.firstChild;
  bar.classList.remove('run');
  void bar.offsetWidth;
  if (playing) bar.classList.add('run');
}

function syncUI() {
  stamp.textContent = 'PROJECT ' + pad(current + 1);

  Array.prototype.forEach.call(thumbBox.children, function (btn, i) {
    btn.classList.toggle('on', i === current);
  });

  const active = thumbBox.children[current];
  if (active) {
    thumbBox.scrollTo({ left: active.offsetLeft - (thumbBox.clientWidth - active.clientWidth) / 2, behavior: 'smooth' });
  }

  restartProgress();
}

playBtn.addEventListener('click', restartProgress);

showBox.setAttribute('tabindex', '0');
showBox.addEventListener('keydown', function (e) {
  if (e.key === 'ArrowRight') go(1);
  if (e.key === 'ArrowLeft') go(-1);
});

syncUI();


/* ---------- 10. SCROLL PROGRESS & HERO PARALLAX ---------- */
const progressBar = document.getElementById('progress');
const heroSection = document.querySelector('.hero');

window.addEventListener('scroll', function () {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
  heroSection.style.setProperty('--shift', Math.min(window.scrollY * 0.2, 80) + 'px');
}, { passive: true });


/* ---------- 11. IMAGE EXTENSION FALLBACK (.jpg / .jpeg / .png / .webp) ---------- */
const EXTENSIONS = ['jpg', 'jpeg', 'png', 'webp'];

document.addEventListener('error', function (e) {
  const img = e.target;
  if (!img || img.tagName !== 'IMG') return;

  const match = (img.getAttribute('src') || '').match(/^(.*)\.(\w+)$/);
  if (!match) return;

  const tried = (img.dataset.tried || '').split(',').filter(Boolean);
  tried.push(match[2].toLowerCase());
  img.dataset.tried = tried.join(',');

  const next = EXTENSIONS.find(function (ext) { return tried.indexOf(ext) < 0; });
  if (next) img.src = match[1] + '.' + next;
  else img.classList.add('broken');
}, true);

/* hero background: find which file type was uploaded */
(function probeHero(list) {
  const ext = list.shift();
  if (!ext) return;
  const test = new Image();
  test.onload = function () { heroSection.style.setProperty('--hero', 'url("hero.' + ext + '")'); };
  test.onerror = function () { probeHero(list); };
  test.src = 'hero.' + ext;
})(EXTENSIONS.slice());
