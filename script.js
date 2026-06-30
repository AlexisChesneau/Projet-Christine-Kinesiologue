/* ══════════════════════════════════════════════════════════════════════
   Christine Almeida — Kinésiologue & Réflexologue
   Vanilla JS : nav sticky, burger menu, accordéons, animations
   ══════════════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ── Burger menu ─────────────────────────────────────────────────── */
  const burger  = document.querySelector('.burger');
  const nav     = document.querySelector('.main-nav');
  const navLinks = nav ? nav.querySelectorAll('.nav-link') : [];

  function closeMenu() {
    burger.classList.remove('open');
    nav.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  function openMenu() {
    burger.classList.add('open');
    nav.classList.add('open');
    burger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  if (burger && nav) {
    burger.addEventListener('click', () => {
      const isOpen = nav.classList.contains('open');
      isOpen ? closeMenu() : openMenu();
    });

    navLinks.forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && nav.classList.contains('open')) closeMenu();
    });
  }

  /* ── Header ombre au scroll ──────────────────────────────────────── */
  const header = document.querySelector('.site-header');

  function updateHeader() {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 20);
  }

  /* ── Lien nav actif selon scroll ────────────────────────────────── */
  const sections = document.querySelectorAll('main section[id]');

  function updateActiveNav() {
    const scrollY = window.scrollY + 100;
    let current = '';

    sections.forEach(section => {
      if (section.offsetTop <= scrollY) current = section.id;
    });

    navLinks.forEach(link => {
      const href = link.getAttribute('href').replace('#', '');
      link.classList.toggle('active', href === current);
    });
  }

  /* ── Parallaxe légère sur les séparateurs ───────────────────────── */
  const seps = document.querySelectorAll('.sep');

  function updateParallax() {
    const scrollY = window.scrollY;
    seps.forEach(sep => {
      const rect    = sep.getBoundingClientRect();
      const visible = rect.top < window.innerHeight && rect.bottom > 0;
      if (!visible) return;
      const offset = (rect.top / window.innerHeight) * 12;
      sep.style.transform = `translateY(${offset}px)`;
    });
  }

  /* ── Animations d'entrée au scroll (IntersectionObserver) ───────── */
  const animEls = document.querySelectorAll(
    '.temoignage-card, .tarif-card, .accordion-item, .vignette'
  );

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          const delay = (i % 3) * 100;
          setTimeout(() => entry.target.classList.add('visible'), delay);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    animEls.forEach(el => obs.observe(el));
  } else {
    /* Fallback sans IntersectionObserver */
    animEls.forEach(el => el.classList.add('visible'));
  }

  /* ── Accordéons ──────────────────────────────────────────────────── */
  const accordions = document.querySelectorAll('.accordion');

  accordions.forEach(accordion => {
    const triggers = accordion.querySelectorAll('.accordion-trigger');

    triggers.forEach(trigger => {
      trigger.addEventListener('click', () => {
        const panel   = trigger.nextElementSibling;
        const isOpen  = trigger.getAttribute('aria-expanded') === 'true';

        /* Ferme les autres dans le même accordéon */
        triggers.forEach(other => {
          if (other === trigger) return;
          other.setAttribute('aria-expanded', 'false');
          const otherPanel = other.nextElementSibling;
          if (otherPanel) otherPanel.hidden = true;
        });

        /* Toggle courant */
        trigger.setAttribute('aria-expanded', String(!isOpen));
        if (panel) panel.hidden = isOpen;

        /* Smooth scroll si l'élément sort de l'écran après ouverture */
        if (!isOpen) {
          requestAnimationFrame(() => {
            const rect = trigger.getBoundingClientRect();
            if (rect.top < 80) {
              window.scrollBy({ top: rect.top - 100, behavior: 'smooth' });
            }
          });
        }
      });
    });
  });

  /* ── Formulaire contact (mailto) ────────────────────────────────── */
  const form    = document.getElementById('contact-form');
  const success = document.getElementById('form-success');

  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();

      const nom     = (form.querySelector('#nom').value     || '').trim();
      const email   = (form.querySelector('#email').value   || '').trim();
      const message = (form.querySelector('#message').value || '').trim();

      if (!nom || !email || !message) {
        /* Validation minimaliste */
        form.querySelectorAll('[required]').forEach(field => {
          if (!field.value.trim()) {
            field.style.borderColor = '#C0614A';
            field.addEventListener('input', () => {
              field.style.borderColor = '';
            }, { once: true });
          }
        });
        return;
      }

      const subject = encodeURIComponent(`Contact site — ${nom}`);
      const body    = encodeURIComponent(
        `${message}\n\n---\nNom : ${nom}\nE-mail : ${email}`
      );

      window.location.href =
        `mailto:christine.almeida648@yahoo.com?subject=${subject}&body=${body}`;

      if (success) {
        success.hidden = false;
        success.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }

  /* ── Smooth scroll pour ancres (support Safari ancien) ──────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ── Boucle scroll unique ────────────────────────────────────────── */
  let ticking = false;

  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      updateHeader();
      updateActiveNav();
      updateParallax();
      ticking = false;
    });
  }, { passive: true });

  /* Init */
  updateHeader();
  updateActiveNav();

})();
