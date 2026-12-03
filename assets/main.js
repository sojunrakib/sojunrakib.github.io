/* Personalize the links here before publishing. Leave blank to keep them disabled. */
const portfolio = {
  email: 'rakibulhasansojun@gmail.com', // e.g. 'hello@yourdomain.com'
  linkedin: 'https://www.linkedin.com/in/rakibul-hasan20/', // e.g. 'https://www.linkedin.com/in/your-handle/'
  github: 'https://github.com/sojunrakib' // e.g. 'https://github.com/your-handle'
};

document.documentElement.classList.add('js');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Accessible, functional mobile navigation.
const menuButton = document.querySelector('.menu-toggle');
const mobileNav = document.getElementById('mobile-nav');
menuButton?.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  menuButton.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
  mobileNav.hidden = expanded;
});
mobileNav?.querySelectorAll('a').forEach((anchor) => {
  anchor.addEventListener('click', () => {
    mobileNav.hidden = true;
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Open navigation');
  });
});

const safeExternal = (value) => {
  try { const u = new URL(value); return (u.protocol === 'https:' || u.protocol === 'http:') ? u.href : null; }
  catch { return null; }
};
function setContactLink(id, value, type) {
  const el = document.getElementById(id);
  if (!el) return;
  const destination = type === 'email' ? (value && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? `mailto:${value}` : null) : safeExternal(value);
  if (!destination) {
    el.addEventListener('click', (event) => event.preventDefault());
    return;
  }
  el.href = destination;
  el.removeAttribute('aria-disabled');
  if (type !== 'email') { el.target = '_blank'; el.rel = 'noopener noreferrer'; }
}
setContactLink('email-link', portfolio.email, 'email');
setContactLink('linkedin-link', portfolio.linkedin, 'url');
setContactLink('github-link', portfolio.github, 'url');
document.getElementById('year').textContent = String(new Date().getFullYear());

// Copy email button with Clipboard API + execCommand fallback.
const copyEmailBtn = document.getElementById('copy-email-btn');
const copyStatus = document.getElementById('copy-status');
let copyTimer;
function copyTextFallback(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  const ok = document.execCommand('copy');
  document.body.removeChild(ta);
  return ok;
}
copyEmailBtn?.addEventListener('click', async () => {
  if (!portfolio.email) return;
  let copied = false;
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(portfolio.email);
      copied = true;
    } else {
      copied = copyTextFallback(portfolio.email);
    }
  } catch {
    copied = copyTextFallback(portfolio.email);
  }
  if (copyStatus) {
    copyStatus.textContent = copied ? 'Copied!' : portfolio.email;
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => { copyStatus.textContent = ''; }, 2500);
  }
});

// Header logo, footer brand and "Back to top" return to the very top (hero), even though the sticky header is always "in view".
document.querySelectorAll('.logo, .footer-brand, .back-top').forEach((link) => link.addEventListener('click', (event) => {
  event.preventDefault();
  window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  if (mobileNav && !mobileNav.hidden) {
    mobileNav.hidden = true;
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Open navigation');
  }
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
}));

// Scroll progress bar & active navigation highlight.
const progressBar = document.querySelector('.scroll-progress');
const navLinks = [...document.querySelectorAll('.desktop-nav a, .mobile-nav a')];
const trackedSections = ['about', 'expertise', 'work', 'process']
  .map((id) => document.getElementById(id))
  .filter(Boolean);

const siteHeader = document.querySelector('.site-header');

let scrollTicking = false;
function updateScrollUI() {
  scrollTicking = false;
  const scrollTop = window.scrollY;
  // Compact header once scrolled; the gap between thresholds prevents flicker.
  if (siteHeader) {
    if (scrollTop > 80) siteHeader.classList.add('is-scrolled');
    else if (scrollTop < 20) siteHeader.classList.remove('is-scrolled');
  }
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  if (progressBar && maxScroll > 0) {
    const ratio = Math.min(1, Math.max(0, scrollTop / maxScroll));
    progressBar.style.transform = `scaleX(${ratio})`;
  }
  const offset = scrollTop + 140;
  let activeId = '';
  for (const sec of trackedSections) {
    if (sec.offsetTop <= offset) activeId = sec.id;
  }
  navLinks.forEach((link) => {
    const matches = activeId && link.getAttribute('href') === `#${activeId}`;
    link.classList.toggle('is-active', Boolean(matches));
  });
}
window.addEventListener('scroll', () => {
  if (!scrollTicking) {
    scrollTicking = true;
    requestAnimationFrame(updateScrollUI);
  }
}, { passive: true });
updateScrollUI();

// Below-the-fold scroll reveal & metric count-up (skipped under reduced motion).
if (!reducedMotion && 'IntersectionObserver' in window) {
  const revealTargets = document.querySelectorAll(
    '.focus-strip, .about-grid, .expertise-card, .principle-inner, .project-card, .process-intro, .step, .skills-content, .event-head, .gallery-card, .contact-panel, .contact-details'
  );
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((el) => {
    el.classList.add('reveal');
    revealObserver.observe(el);
  });

  const countEls = document.querySelectorAll('.count-up');
  const countObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      obs.unobserve(entry.target);
      const el = entry.target;
      const target = Number(el.dataset.target);
      const decimals = Number(el.dataset.decimals || 0);
      const suffix = el.dataset.suffix || '';
      if (!Number.isFinite(target)) return;
      const duration = 900;
      const start = performance.now();
      function step(now) {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const current = target * eased;
        el.textContent = (t < 1 ? current.toFixed(decimals) : target.toFixed(decimals)) + suffix;
        if (t < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }, { threshold: 0.4 });
  countEls.forEach((el) => countObserver.observe(el));
}

// Achievement gallery lightbox.
const galleryCards = [...document.querySelectorAll('.gallery-card')];
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxClose = document.getElementById('lightbox-close');
const lightboxPrev = document.getElementById('lightbox-prev');
const lightboxNext = document.getElementById('lightbox-next');
let galleryIndex = 0;

function showGalleryItem(index) {
  if (!galleryCards.length || !lightbox || !lightboxImg || !lightboxCaption) return;
  galleryIndex = (index + galleryCards.length) % galleryCards.length;
  const img = galleryCards[galleryIndex].querySelector('img');
  const title = galleryCards[galleryIndex].querySelector('.gallery-title')?.textContent?.replace('↗', '').trim() || '';
  if (!img) return;
  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt;
  lightboxCaption.textContent = `${title} — ${img.alt}`;
}
function openLightbox(index) {
  if (!lightbox) return;
  showGalleryItem(index);
  lightbox.hidden = false;
  lightboxClose?.focus();
}
function closeLightbox() {
  if (!lightbox || lightbox.hidden) return;
  lightbox.hidden = true;
  galleryCards[galleryIndex]?.focus();
}

galleryCards.forEach((card, idx) => {
  card.addEventListener('click', () => openLightbox(idx));
});
lightboxClose?.addEventListener('click', closeLightbox);
lightboxPrev?.addEventListener('click', () => showGalleryItem(galleryIndex - 1));
lightboxNext?.addEventListener('click', () => showGalleryItem(galleryIndex + 1));
lightbox?.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (event) => {
  if (!lightbox || lightbox.hidden) return;
  if (event.key === 'Escape') closeLightbox();
  if (event.key === 'ArrowLeft') showGalleryItem(galleryIndex - 1);
  if (event.key === 'ArrowRight') showGalleryItem(galleryIndex + 1);
});

// Fallback for any missing/broken organization logo in "Recognized at".
function applyLogoFallback(img) {
  const chip = img.closest('.recognized-chip');
  const item = img.closest('.recognized-item');
  if (!chip || !item || chip.querySelector('.recognized-fallback')) return;
  const fallback = document.createElement('span');
  fallback.className = 'recognized-fallback';
  fallback.textContent = item.dataset.org || img.alt || 'Organization';
  img.replaceWith(fallback);
}
document.querySelectorAll('.recognized-chip img').forEach((img) => {
  if (img.complete && img.naturalWidth === 0) applyLogoFallback(img);
  img.addEventListener('error', () => applyLogoFallback(img), { once: true });
});

// Duplicate technical skills tracks for a seamless CSS marquee (skipped under reduced motion).
const skillsCarousel = document.querySelector('.skills-carousel');
if (skillsCarousel && !reducedMotion) {
  skillsCarousel.querySelectorAll('.skills-track').forEach((track) => {
    const group = track.querySelector('.skills-group');
    if (!group) return;
    const clone = group.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    clone.querySelectorAll('[tabindex]').forEach((el) => el.removeAttribute('tabindex'));
    track.appendChild(clone);
  });
  skillsCarousel.classList.add('is-carousel');
}

// Portrait tilt & parallax: pointer position over the hero drives --mx/--my (-1..1). Mouse/trackpad only.
const heroSection = document.querySelector('.hero');
const heroMedia = document.querySelector('.hero-media');
if (heroSection && heroMedia && !reducedMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  let tiltFrame = 0;
  let pointer = null;
  const clamp = (v) => Math.max(-1, Math.min(1, v));
  const applyTilt = () => {
    tiltFrame = 0;
    if (!pointer) {
      // Drop the 3D transform at rest so the photo is drawn flat and sharp.
      heroMedia.classList.remove('is-tilting');
      heroMedia.style.setProperty('--mx', '0');
      heroMedia.style.setProperty('--my', '0');
      return;
    }
    heroMedia.classList.add('is-tilting');
    const r = heroMedia.getBoundingClientRect();
    const mx = clamp((pointer.x - (r.left + r.width / 2)) / (r.width / 2));
    const my = clamp((pointer.y - (r.top + r.height / 2)) / (r.height / 2));
    heroMedia.style.setProperty('--mx', mx.toFixed(3));
    heroMedia.style.setProperty('--my', my.toFixed(3));
  };
  const queueTilt = () => { if (!tiltFrame) tiltFrame = requestAnimationFrame(applyTilt); };
  heroSection.addEventListener('pointermove', (e) => { pointer = { x: e.clientX, y: e.clientY }; queueTilt(); }, { passive: true });
  heroSection.addEventListener('pointerleave', () => { pointer = null; queueTilt(); });
}

// Mouse-only interactions (skipped on touch and under reduced motion):
// cursor ring, magnetic buttons, hero spotlight, card glow.
if (!reducedMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  // 1. Cursor ring that trails the native cursor and reacts to what is underneath.
  const ring = document.createElement('div');
  ring.className = 'cursor-ring';
  ring.setAttribute('aria-hidden', 'true');
  ring.innerHTML = '<span class="cursor-ring-inner"><span class="cursor-ring-label">View</span></span>';
  document.body.appendChild(ring);
  let ringX = 0, ringY = 0, targetX = 0, targetY = 0, ringFrame = 0;
  const followRing = () => {
    ringX += (targetX - ringX) * 0.22;
    ringY += (targetY - ringY) * 0.22;
    ring.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0)`;
    const settled = Math.abs(targetX - ringX) < 0.1 && Math.abs(targetY - ringY) < 0.1;
    ringFrame = settled ? 0 : requestAnimationFrame(followRing);
  };
  const setRingState = (target) => {
    const view = target.closest('.gallery-card');
    const link = !view && target.closest('a, button, [role="button"], .skill-pill, .recognized-item, input, label');
    const text = !view && !link && target.closest('p, h1, h2, h3, h4, li');
    ring.classList.toggle('is-view', Boolean(view));
    ring.classList.toggle('is-link', Boolean(link));
    ring.classList.toggle('is-text', Boolean(text));
  };
  document.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    targetX = e.clientX;
    targetY = e.clientY;
    if (!ring.classList.contains('is-visible')) {
      ringX = targetX;
      ringY = targetY;
      ring.classList.add('is-visible');
    }
    if (e.target instanceof Element) setRingState(e.target);
    if (!ringFrame) ringFrame = requestAnimationFrame(followRing);
  }, { passive: true });
  document.addEventListener('pointerdown', () => ring.classList.add('is-pressed'));
  document.addEventListener('pointerup', () => ring.classList.remove('is-pressed'));
  document.documentElement.addEventListener('mouseleave', () => ring.classList.remove('is-visible'));

  // 2. Magnetic buttons: lean toward the pointer, spring back on leave.
  document.querySelectorAll('.nav-cta, .hero-actions .btn, .contact-actions .btn').forEach((el) => {
    el.classList.add('is-magnetic');
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      el.style.translate = `${(dx * 7).toFixed(1)}px ${(dy * 5).toFixed(1)}px`;
    });
    el.addEventListener('pointerleave', () => { el.style.translate = ''; });
  });

  // 3. Soft lime spotlight that follows the pointer across the hero background.
  const heroEl = document.querySelector('.hero');
  if (heroEl) {
    const spot = document.createElement('div');
    spot.className = 'hero-spotlight';
    spot.setAttribute('aria-hidden', 'true');
    const grid = heroEl.querySelector('.hero-gridbg');
    if (grid) grid.after(spot);
    else heroEl.prepend(spot);
    heroEl.addEventListener('pointermove', (e) => {
      const r = heroEl.getBoundingClientRect();
      spot.style.transform = `translate3d(${(e.clientX - r.left).toFixed(0)}px, ${(e.clientY - r.top).toFixed(0)}px, 0)`;
      spot.classList.add('is-on');
    }, { passive: true });
    heroEl.addEventListener('pointerleave', () => spot.classList.remove('is-on'));
  }

  // 4. Card glow: light and a lime edge that follow the pointer inside each card.
  document.querySelectorAll('.expertise-card, .project-card, .gallery-card').forEach((card) => {
    const surface = card.matches('.expertise-card') ? card : card.querySelector('.project-art, .gallery-media');
    if (!surface) return;
    surface.classList.add('glow-surface');
    card.addEventListener('pointermove', (e) => {
      const r = surface.getBoundingClientRect();
      surface.style.setProperty('--gx', `${(e.clientX - r.left).toFixed(0)}px`);
      surface.style.setProperty('--gy', `${(e.clientY - r.top).toFixed(0)}px`);
    }, { passive: true });
  });
}

// Project illustrations: SVG motion (delivery rider, orbiting astronaut) plays only while a card is hovered.
document.querySelectorAll('.project-art .art-svg').forEach((svg) => {
  if (typeof svg.pauseAnimations !== 'function') return;
  const restTime = Number(svg.dataset.rest || 0);
  const freeze = () => { svg.pauseAnimations(); svg.setCurrentTime(restTime); };
  freeze();
  const card = svg.closest('.project-card');
  if (!card || reducedMotion || !window.matchMedia('(hover: hover)').matches) return;
  card.addEventListener('pointerenter', () => svg.unpauseAnimations());
  card.addEventListener('pointerleave', freeze);
});
