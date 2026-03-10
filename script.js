/**
 * GM TAJ ELECTRICIANS – script.js
 * Handles: sticky navbar, scroll animations,
 *          back-to-top button, smooth nav scroll,
 *          and active nav link highlighting.
 */

'use strict';

/* ──────────────────────────────────────────────────────────
   DOM Elements
────────────────────────────────────────────────────────── */
const mainNav    = document.getElementById('mainNav');
const backToTop  = document.getElementById('backToTop');
const navLinks   = document.querySelectorAll('.navbar-nav .nav-link');
const sections   = document.querySelectorAll('section[id]');
const animEls    = document.querySelectorAll('.animate-on-scroll');

/* ──────────────────────────────────────────────────────────
   1. Sticky Navbar Shadow & Back-to-Top Visibility
────────────────────────────────────────────────────────── */
function handleScroll() {
  const scrollY = window.scrollY;

  // Add shadow class when scrolled past 60px
  if (scrollY > 60) {
    mainNav.classList.add('scrolled');
  } else {
    mainNav.classList.remove('scrolled');
  }

  // Show/hide back-to-top button
  if (scrollY > 400) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }

  // Highlight active nav link
  highlightActiveNav(scrollY);
}

/* ──────────────────────────────────────────────────────────
   2. Active Navigation Highlighting on Scroll
────────────────────────────────────────────────────────── */
function highlightActiveNav(scrollY) {
  const offset = mainNav ? mainNav.offsetHeight + 20 : 80;

  let currentSection = '';

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - offset;
    if (scrollY >= sectionTop) {
      currentSection = section.getAttribute('id');
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove('active');
    const href = link.getAttribute('href');
    if (href === `#${currentSection}`) {
      link.classList.add('active');
    }
  });
}

/* ──────────────────────────────────────────────────────────
   3. Back to Top Button
────────────────────────────────────────────────────────── */
if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ──────────────────────────────────────────────────────────
   4. Smooth Scroll for Nav Links (close mobile menu)
────────────────────────────────────────────────────────── */
navLinks.forEach((link) => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');

    // Only handle in-page anchor links
    if (href && href.startsWith('#')) {
      e.preventDefault();

      const target = document.querySelector(href);
      if (target) {
        const navHeight = mainNav ? mainNav.offsetHeight : 70;
        const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight;

        window.scrollTo({ top: targetTop, behavior: 'smooth' });
      }

      // Close Bootstrap mobile collapse menu
      const navbarCollapse = document.getElementById('navbarMenu');
      if (navbarCollapse && navbarCollapse.classList.contains('show')) {
        const bsCollapse = window.bootstrap?.Collapse.getInstance(navbarCollapse);
        if (bsCollapse) {
          bsCollapse.hide();
        } else {
          navbarCollapse.classList.remove('show');
        }
      }
    }
  });
});

/* ──────────────────────────────────────────────────────────
   5. Scroll-triggered Fade-in Animation (IntersectionObserver)
────────────────────────────────────────────────────────── */
function initScrollAnimations() {
  if (!('IntersectionObserver' in window)) {
    // Fallback: make all elements visible immediately
    animEls.forEach((el) => el.classList.add('animated'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
          observer.unobserve(entry.target); // animate once
        }
      });
    },
    { threshold: 0, rootMargin: '0px 0px -30px 0px' }
  );

  animEls.forEach((el) => observer.observe(el));

  // Hard failsafe: reveal all elements after 1.5s in case observer doesn't fire
  setTimeout(() => {
    document.querySelectorAll('.animate-on-scroll:not(.animated)').forEach((el) => {
      el.classList.add('animated');
    });
  }, 1500);
}

/* ──────────────────────────────────────────────────────────
   6. Add animate-on-scroll class to key elements dynamically
   (so HTML stays clean — classes are added here)
────────────────────────────────────────────────────────── */
function addAnimationClasses() {
  const animateSelectors = [
    '.service-card',
    '.electrician-card',
    '.why-item',
    '.contact-info-card',
    '.map-container',
    '.section-header',
    '.hero-trust .trust-item',
    '.highlight-stat',
  ];

  animateSelectors.forEach((selector) => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.classList.add('animate-on-scroll');
      // Stagger delay for grid items
      el.style.transitionDelay = `${i * 0.08}s`;
    });
  });
}

/* ──────────────────────────────────────────────────────────
   7. Floating Buttons: show after short delay on page load
────────────────────────────────────────────────────────── */
function initFABs() {
  const fabCall      = document.getElementById('fabCall');
  const fabWhatsapp  = document.getElementById('fabWhatsapp');

  // Fade FABs in after 1.2 seconds
  if (fabCall && fabWhatsapp) {
    setTimeout(() => {
      fabCall.style.opacity     = '1';
      fabWhatsapp.style.opacity = '1';
    }, 1200);

    // Start hidden
    fabCall.style.opacity     = '0';
    fabWhatsapp.style.opacity = '0';
    fabCall.style.transition     = 'opacity 0.6s ease, transform 0.3s ease, box-shadow 0.3s ease';
    fabWhatsapp.style.transition = 'opacity 0.6s ease, transform 0.3s ease, box-shadow 0.3s ease';
  }
}

/* ──────────────────────────────────────────────────────────
   8. Year auto-update in footer copyright (future-proof)
────────────────────────────────────────────────────────── */
function updateCopyrightYear() {
  const yearEls = document.querySelectorAll('.copyright-year');
  const year    = new Date().getFullYear();
  yearEls.forEach((el) => { el.textContent = year; });
}

/* ──────────────────────────────────────────────────────────
   INITIALISE
────────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  addAnimationClasses();
  initScrollAnimations();
  initFABs();
  updateCopyrightYear();

  // Run on initial load to set correct state
  handleScroll();
});

// Throttled scroll handler for performance
let scrollTicking = false;
window.addEventListener('scroll', () => {
  if (!scrollTicking) {
    window.requestAnimationFrame(() => {
      handleScroll();
      scrollTicking = false;
    });
    scrollTicking = true;
  }
}, { passive: true });
