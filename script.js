// ── Nav scroll effect ──
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ── Hamburger menu ──
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
  navLinks.style.flexDirection = 'column';
  navLinks.style.position = 'absolute';
  navLinks.style.top = '100%';
  navLinks.style.right = '24px';
  navLinks.style.background = 'rgba(26,13,5,0.97)';
  navLinks.style.padding = '20px 28px';
  navLinks.style.borderRadius = '8px';
  navLinks.style.border = '1px solid rgba(201,169,110,0.15)';
  navLinks.style.gap = '16px';
});

// Close mobile menu on link click
document.querySelectorAll('.nav-links a, .btn-order').forEach(el => {
  el.addEventListener('click', () => {
    if (window.innerWidth <= 768) {
      navLinks.style.display = 'none';
    }
  });
});

// ── Button hover ripple ──
document.querySelectorAll('.btn-primary, .btn-secondary, .btn-order, .btn-add').forEach(btn => {
  btn.addEventListener('click', function (e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.cssText = `
      position: absolute;
      width: ${size}px; height: ${size}px;
      left: ${x}px; top: ${y}px;
      background: rgba(255,255,255,0.15);
      border-radius: 50%;
      transform: scale(0);
      animation: rippleAnim 0.5s ease-out forwards;
      pointer-events: none;
    `;
    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 500);
  });
});

const rippleStyle = document.createElement('style');
rippleStyle.textContent = `@keyframes rippleAnim { to { transform: scale(2.5); opacity: 0; } }`;
document.head.appendChild(rippleStyle);

// ── Parallax on hero circles ──
window.addEventListener('mousemove', (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 20;
  const y = (e.clientY / window.innerHeight - 0.5) * 20;
  const c1 = document.querySelector('.c1');
  const c2 = document.querySelector('.c2');
  const c3 = document.querySelector('.c3');
  if (c1) c1.style.transform = `translate(${x * 0.5}px, ${y * 0.5}px)`;
  if (c2) c2.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
  if (c3) c3.style.transform = `translate(${x * 0.8}px, ${y * 0.8}px)`;
});

// ── Menu filter ──
const filterBtns = document.querySelectorAll('.filter-btn');
const menuCards = document.querySelectorAll('.menu-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    menuCards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.classList.remove('hidden');
        card.style.animation = 'fadeIn 0.3s ease forwards';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ── Scroll reveal ──
const revealEls = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => observer.observe(el));

// ── Auto-add reveal classes to section elements ──
document.querySelectorAll('.about-grid, .specials-grid, .menu-grid, .gallery-grid, .reviews-grid, .visit-grid').forEach((el, i) => {
  el.classList.add('reveal');
});

document.querySelectorAll('.about-visual, .about-text, .section-title, .pill').forEach((el, i) => {
  el.classList.add('reveal');
  if (i % 3 === 1) el.classList.add('reveal-delay-1');
  if (i % 3 === 2) el.classList.add('reveal-delay-2');
});

document.querySelectorAll('.spec-card, .menu-card, .review-card').forEach((el, i) => {
  el.classList.add('reveal');
  const delay = i % 4;
  if (delay === 1) el.classList.add('reveal-delay-1');
  if (delay === 2) el.classList.add('reveal-delay-2');
  if (delay === 3) el.classList.add('reveal-delay-3');
});

// Re-observe after adding classes
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ── Smooth scroll for nav links ──
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ── Hero button nav ──
document.querySelector('.btn-primary')?.addEventListener('click', () => {
  document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' });
});
document.querySelector('.btn-secondary')?.addEventListener('click', () => {
  document.querySelector('#visit')?.scrollIntoView({ behavior: 'smooth' });
});

// ── 3D Tilt effect for spec cards ──
document.querySelectorAll('.spec3d-card').forEach(card => {
  const wrap = card.parentElement;

  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);

    const rotX = -dy * 14;
    const rotY =  dx * 14;

    card.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.03)`;

    // Move shine to follow cursor
    const shine = card.querySelector('.spec3d-shine');
    const sx = ((e.clientX - rect.left) / rect.width) * 100;
    const sy = ((e.clientY - rect.top)  / rect.height) * 100;
    shine.style.background = `radial-gradient(circle at ${sx}% ${sy}%, rgba(255,255,255,0.1) 0%, transparent 60%)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
    card.style.transition = 'transform 0.5s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.3s ease';
    setTimeout(() => { card.style.transition = 'transform 0.08s ease-out, box-shadow 0.3s ease'; }, 500);
  });

  card.addEventListener('mouseenter', () => {
    card.style.transition = 'transform 0.08s ease-out, box-shadow 0.3s ease';
  });
});
