/* =============================================
   MAIN.JS v2 — Awwwards-level interactions
   ============================================= */

gsap.registerPlugin(ScrollTrigger);

// ─── PAGE INTRO (stolen from Grégory Lallé / LEEROY) ─
const overlay = document.getElementById('overlay');
const overlayText = overlay.querySelector('.overlay-text');

const introTl = gsap.timeline();
introTl
  .to(overlayText, { opacity: 1, duration: 0.3, ease: 'power2.out' })
  .to(overlay, {
    scaleY: 0,
    transformOrigin: 'top',
    duration: 0.9,
    ease: 'power4.inOut',
    delay: 0.3
  })
  .set(overlay, { display: 'none' })
  .from('.hero-label', { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.2')
  .from('.ht-inner', { yPercent: 110, duration: 0.9, ease: 'power4.out', stagger: 0.1 }, '-=0.4')
  .from('.hero-bottom > *', { y: 20, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out' }, '-=0.3');

// ─── CUSTOM CURSOR (mix-blend-mode: difference trick) ─
const cursor = document.getElementById('cursor');
const cursorLabel = document.getElementById('cursorLabel');

let mx = 0, my = 0;
let cx = 0, cy = 0;
let isExpanded = false;

document.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
});

(function trackCursor() {
  cx += (mx - cx) * 0.14;
  cy += (my - cy) * 0.14;
  gsap.set(cursor, { x: cx, y: cy });
  requestAnimationFrame(trackCursor);
})();

function expandCursor(label = '') {
  cursor.classList.add('expanded');
  cursorLabel.textContent = label;
}

function shrinkCursor() {
  cursor.classList.remove('expanded');
  cursorLabel.textContent = '';
}

// Hover targets
document.querySelectorAll('a, button, .proj-card, .st-row').forEach(el => {
  el.addEventListener('mouseenter', () => expandCursor(el.dataset.cursor || ''));
  el.addEventListener('mouseleave', shrinkCursor);
});

document.querySelectorAll('.proj-card').forEach(el => {
  el.addEventListener('mouseenter', () => expandCursor('смотреть'));
});

// ─── SCROLL INDICATOR ────────────────────────
const scrollProgress = document.getElementById('scrollProgress');
const scrollNum = document.getElementById('scrollNum');

window.addEventListener('scroll', () => {
  const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight);
  scrollProgress.style.height = (pct * 100) + '%';
  scrollNum.textContent = String(Math.round(pct * 100)).padStart(2, '0');
}, { passive: true });

// ─── MENU ─────────────────────────────────────
const menuBtn = document.getElementById('menuBtn');
const fullmenu = document.getElementById('fullmenu');
let menuOpen = false;

menuBtn.addEventListener('click', () => {
  menuOpen = !menuOpen;
  menuBtn.classList.toggle('open', menuOpen);
  fullmenu.classList.toggle('open', menuOpen);
  document.body.style.overflow = menuOpen ? 'hidden' : '';
});

fullmenu.querySelectorAll('.fm-link').forEach(link => {
  link.addEventListener('click', () => {
    menuOpen = false;
    menuBtn.classList.remove('open');
    fullmenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ─── SCROLL REVEALS ────────────────────────────
gsap.utils.toArray('.reveal').forEach(el => {
  gsap.to(el, {
    scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none reverse' },
    y: 0, opacity: 1, duration: 0.8, ease: 'power3.out'
  });
});

// Reveal lines (about heading)
document.querySelectorAll('.reveal-line').forEach((line, i) => {
  const inner = document.createElement('span');
  inner.style.display = 'block';
  inner.innerHTML = line.innerHTML;
  line.innerHTML = '';
  line.appendChild(inner);

  gsap.from(inner, {
    scrollTrigger: { trigger: line, start: 'top 90%', toggleActions: 'play none none reverse' },
    yPercent: 110,
    duration: 0.8,
    ease: 'power4.out',
    delay: i * 0.08
  });
});

// ─── COUNTERS ──────────────────────────────────
document.querySelectorAll('.a-stat-num[data-count]').forEach(el => {
  const target = +el.dataset.count;
  ScrollTrigger.create({
    trigger: el,
    start: 'top 85%',
    once: true,
    onEnter() {
      gsap.to({ val: 0 }, {
        val: target,
        duration: 1.4,
        ease: 'power2.out',
        onUpdate() { el.textContent = Math.round(this.targets()[0].val); }
      });
    }
  });
});

// ─── SKILLS BARS ──────────────────────────────
document.querySelectorAll('.st-row').forEach(row => {
  ScrollTrigger.create({
    trigger: row,
    start: 'top 85%',
    once: true,
    onEnter() { row.classList.add('animated'); }
  });
});

// ─── SKILLS ROW STAGGER ───────────────────────
gsap.utils.toArray('.st-row').forEach((row, i) => {
  gsap.from(row, {
    scrollTrigger: { trigger: row, start: 'top 88%', toggleActions: 'play none none reverse' },
    x: -30,
    opacity: 0,
    duration: 0.7,
    ease: 'power3.out',
    delay: i * 0.06
  });
});

// ─── HORIZONTAL DRAG SCROLL ───────────────────
// (Stolen from Cappen / General Condition)
const trackWrap = document.querySelector('.proj-track-wrap');
let isDown = false;
let startX;
let scrollLeft;

trackWrap.addEventListener('mousedown', e => {
  isDown = true;
  trackWrap.classList.add('grabbing');
  startX = e.pageX - trackWrap.offsetLeft;
  scrollLeft = trackWrap.scrollLeft;
});

trackWrap.addEventListener('mouseleave', () => {
  isDown = false;
  trackWrap.classList.remove('grabbing');
});

trackWrap.addEventListener('mouseup', () => {
  isDown = false;
  trackWrap.classList.remove('grabbing');
});

trackWrap.addEventListener('mousemove', e => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - trackWrap.offsetLeft;
  const walk = (x - startX) * 1.5;
  trackWrap.scrollLeft = scrollLeft - walk;
});

// Touch support
trackWrap.addEventListener('touchstart', e => {
  startX = e.touches[0].pageX - trackWrap.offsetLeft;
  scrollLeft = trackWrap.scrollLeft;
}, { passive: true });

trackWrap.addEventListener('touchmove', e => {
  const x = e.touches[0].pageX - trackWrap.offsetLeft;
  trackWrap.scrollLeft = scrollLeft - (x - startX) * 1.5;
}, { passive: true });

// ─── MAGNETIC BUTTONS ─────────────────────────
// (Stolen from Samsy Ninja / Fiddle.Digital)
document.querySelectorAll('.magnetic').forEach(el => {
  el.addEventListener('mousemove', e => {
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top  + rect.height / 2;
    const dx = (e.clientX - cx) * 0.35;
    const dy = (e.clientY - cy) * 0.35;
    gsap.to(el, { x: dx, y: dy, duration: 0.4, ease: 'power2.out' });
  });

  el.addEventListener('mouseleave', () => {
    gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)' });
  });
});

// ─── MARQUEE PAUSE ON HOVER ───────────────────
const marqueeTrack = document.querySelector('.marquee-track');
marqueeTrack.addEventListener('mouseenter', () => {
  gsap.to(marqueeTrack, { animationPlayState: 'paused' });
  marqueeTrack.style.animationPlayState = 'paused';
});
marqueeTrack.addEventListener('mouseleave', () => {
  marqueeTrack.style.animationPlayState = 'running';
});

// ─── HERO GRID PARALLAX ───────────────────────
window.addEventListener('scroll', () => {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const y = window.scrollY;
  hero.style.setProperty('--scroll', y + 'px');
  hero.querySelector('.hero::before');
}, { passive: true });

// ─── PROJECT CARD TILT ────────────────────────
document.querySelectorAll('.proj-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    gsap.to(card, {
      rotateY: x * 8,
      rotateX: -y * 8,
      duration: 0.4,
      ease: 'power1.out',
      transformPerspective: 900
    });
  });
  card.addEventListener('mouseleave', () => {
    gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.6, ease: 'power3.out' });
  });
});

// ─── NAV HIDE ON SCROLL ──────────────────────
let lastScroll = 0;
const nav = document.querySelector('.nav');

window.addEventListener('scroll', () => {
  const current = window.scrollY;
  // keep nav visible — mix-blend-mode: difference already makes it cool
  lastScroll = current;
}, { passive: true });
