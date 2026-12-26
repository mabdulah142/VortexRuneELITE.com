'use strict';
/* VortexRune — 3D redesign */
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Nav ---------- */
const nav = document.getElementById('topNav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');
burger.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  burger.setAttribute('aria-expanded', String(open));
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  navLinks.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
}));

document.getElementById('year').textContent = new Date().getFullYear();

/* ---------- Reveal on scroll ---------- */
const revealEls = document.querySelectorAll('.reveal');
if (reducedMotion || !('IntersectionObserver' in window)) {
  revealEls.forEach(el => el.classList.add('visible'));
} else {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => io.observe(el));
}

/* ---------- Animated counters ---------- */
function animateCount(el) {
  const target = parseInt(el.dataset.count, 10);
  if (reducedMotion || target === 0) { el.textContent = target; return; }
  const dur = 1600, start = performance.now();
  (function tick(now) {
    const p = Math.min((now - start) / dur, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(tick);
  })(start);
}
const counters = document.querySelectorAll('.stat-num');
const cio = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { animateCount(e.target); cio.unobserve(e.target); } });
}, { threshold: 0.4 });
counters.forEach(el => cio.observe(el));

/* ---------- 3D tilt cards ---------- */
if (!reducedMotion && window.matchMedia('(hover: hover)').matches) {
  document.querySelectorAll('.tilt').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      card.style.transform = 'rotateY(' + ((x - 0.5) * 14) + 'deg) rotateX(' + ((0.5 - y) * 14) + 'deg) translateY(-4px)';
      card.style.setProperty('--mx', (x * 100) + '%');
      card.style.setProperty('--my', (y * 100) + '%');
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
}

/* ---------- FAQ accordion ---------- */
document.querySelectorAll('.faq-item').forEach(item => {
  const btn = item.querySelector('.faq-q');
  const panel = item.querySelector('.faq-a');
  btn.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(other => {
      other.classList.remove('open');
      other.querySelector('.faq-a').style.maxHeight = '0';
      other.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
    });
    if (!isOpen) {
      item.classList.add('open');
      panel.style.maxHeight = panel.scrollHeight + 'px';
      btn.setAttribute('aria-expanded', 'true');
    }
  });
});

/* ---------- Admin ---------- */
const ADMIN_HASH = 'be7415729cb812a0760e22fabb493733356899f0b1c98b4aa36bef388c2aab88';
const overlay = document.getElementById('adminOverlay');
const loginView = document.getElementById('adminLoginView');
const dashView = document.getElementById('adminDashboardView');
const passInput = document.getElementById('adminPassword');
const passError = document.getElementById('adminError');

function openAdmin() {
  overlay.hidden = false;
  document.body.style.overflow = 'hidden';
  if (!dashView.hidden) return;
  setTimeout(() => passInput.focus(), 60);
}
function closeAdmin() {
  overlay.hidden = true;
  document.body.style.overflow = '';
}
document.getElementById('adminOpen').addEventListener('click', openAdmin);
document.getElementById('adminClose').addEventListener('click', closeAdmin);
overlay.addEventListener('click', e => { if (e.target === overlay) closeAdmin(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !overlay.hidden) closeAdmin(); });
document.getElementById('adminViewSite').addEventListener('click', closeAdmin);

document.getElementById('adminForm').addEventListener('submit', async e => {
  e.preventDefault();
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(passInput.value));
  const hex = [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
  if (hex === ADMIN_HASH) {
    loginView.hidden = true;
    dashView.hidden = false;
    passInput.value = '';
    passError.hidden = true;
  } else {
    passError.hidden = false;
    passInput.select();
  }
});
document.getElementById('adminLogout').addEventListener('click', () => {
  dashView.hidden = true;
  loginView.hidden = false;
  closeAdmin();
});

/* ---------- Three.js hero: rotating rune crystal ---------- */
(function initHero3D() {
  const canvas = document.getElementById('hero3d');
  if (!canvas || typeof THREE === 'undefined') return;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
  camera.position.set(0, 0, 9);

  const group = new THREE.Group();
  scene.add(group);

  // Inner gem
  const gem = new THREE.Mesh(
    new THREE.OctahedronGeometry(1.55, 0),
    new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.9, roughness: 0.18, flatShading: true, emissive: 0x3a2a05 })
  );
  gem.scale.y = 1.45;
  group.add(gem);

  // Wireframe shell
  const shell = new THREE.Mesh(
    new THREE.IcosahedronGeometry(2.5, 1),
    new THREE.MeshBasicMaterial({ color: 0xd4af37, wireframe: true, transparent: true, opacity: 0.16 })
  );
  group.add(shell);

  // Orbit rings
  const rings = [];
  [[3.1, 0xd4af37, 0.5], [3.7, 0x8a6dff, 0.32], [4.3, 0xd4af37, 0.2]].forEach(([r, c, o], i) => {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(r, 0.012, 8, 140),
      new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o })
    );
    ring.rotation.x = Math.PI / 2 + (i - 1) * 0.35;
    ring.rotation.y = i * 0.6;
    group.add(ring);
    rings.push(ring);
  });

  // Orbiting shards
  const shards = [];
  for (let i = 0; i < 14; i++) {
    const s = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.09 + Math.random() * 0.13, 0),
      new THREE.MeshStandardMaterial({ color: i % 3 ? 0xf5d76e : 0x9a7bff, metalness: 0.8, roughness: 0.25, flatShading: true })
    );
    s.userData = { angle: Math.random() * Math.PI * 2, radius: 3 + Math.random() * 1.6, speed: 0.15 + Math.random() * 0.35, yOff: (Math.random() - 0.5) * 2.4 };
    group.add(s);
    shards.push(s);
  }

  // Particles
  const pCount = 650;
  const pos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 26;
    pos[i * 3 + 1] = (Math.random() - 0.5) * 15;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const particles = new THREE.Points(pGeo, new THREE.PointsMaterial({
    color: 0xf5d76e, size: 0.045, transparent: true, opacity: 0.75, depthWrite: false
  }));
  scene.add(particles);

  scene.add(new THREE.AmbientLight(0x554a2a, 1.1));
  const key = new THREE.PointLight(0xffd97a, 2.2, 40); key.position.set(6, 5, 7); scene.add(key);
  const rim = new THREE.PointLight(0x7a5cff, 1.6, 40); rim.position.set(-7, -3, 5); scene.add(rim);

  let mouseX = 0, mouseY = 0, targetX = 0, targetY = 0;
  window.addEventListener('mousemove', e => {
    targetX = (e.clientX / window.innerWidth - 0.5) * 2;
    targetY = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    group.position.x = w > 900 ? 2.6 : 0;
    group.position.y = w > 900 ? 0 : 1.9;
    const s = w > 900 ? 1 : 0.72;
    group.scale.set(s, s, s);
  }
  resize();
  window.addEventListener('resize', resize);

  let running = true, visible = true;
  document.addEventListener('visibilitychange', () => { running = !document.hidden; });
  new IntersectionObserver(entries => { visible = entries[0].isIntersecting; }, { threshold: 0.02 }).observe(canvas);

  const clock = new THREE.Clock();
  function frame() {
    requestAnimationFrame(frame);
    if (!running || !visible) return;
    const t = clock.getElapsedTime();
    mouseX += (targetX - mouseX) * 0.045;
    mouseY += (targetY - mouseY) * 0.045;

    if (!reducedMotion) {
      gem.rotation.y = t * 0.55;
      gem.position.y = Math.sin(t * 1.1) * 0.16;
      shell.rotation.y = -t * 0.14;
      shell.rotation.x = t * 0.07;
      rings.forEach((r, i) => { r.rotation.z = t * (0.12 + i * 0.05) * (i % 2 ? -1 : 1); });
      shards.forEach(s => {
        const u = s.userData, a = u.angle + t * u.speed;
        s.position.set(Math.cos(a) * u.radius, u.yOff + Math.sin(t * 1.4 + u.angle) * 0.25, Math.sin(a) * u.radius * 0.55);
        s.rotation.y = t * 1.6; s.rotation.x = t;
      });
      particles.rotation.y = t * 0.02;
    }
    group.rotation.y = mouseX * 0.35;
    group.rotation.x = mouseY * 0.22;
    renderer.render(scene, camera);
  }
  frame();
})();
