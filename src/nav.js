import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initNav() {
  const nav = document.getElementById('nav');
  const navLinks = document.querySelectorAll('.nav__link');
  const sections = document.querySelectorAll('section[id]');
  const ctaBtn = document.getElementById('nav-cta');
  const exploreBtn = document.getElementById('explore-btn');

  if (!nav) return;

  // Scroll effect on nav
  ScrollTrigger.create({
    trigger: 'body',
    start: 'top -80',
    end: 'bottom bottom',
    onToggle: (self) => {
      nav.classList.toggle('scrolled', self.isActive);
    }
  });

  // Smooth scroll for nav links
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href').slice(1);
      const target = document.getElementById(targetId);
      if (target) {
        const navHeight = nav.offsetHeight;
        const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({ top: targetPos, behavior: 'smooth' });
      }
    });
  });

  // Scroll spy - highlight active section
  const observerOptions = {
    rootMargin: `-${nav.offsetHeight}px 0px -60% 0px`,
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));

  // CTA buttons scroll to specs
  [ctaBtn, exploreBtn].forEach(btn => {
    if (btn) {
      btn.addEventListener('click', () => {
        const specs = document.getElementById('specs');
        if (specs) {
          const navHeight = nav.offsetHeight;
          const targetPos = specs.getBoundingClientRect().top + window.scrollY - navHeight;
          window.scrollTo({ top: targetPos, behavior: 'smooth' });
        }
      });
    }
  });

  // Mobile menu toggle (if needed later)
  // const menuBtn = document.getElementById('menu-btn');
  // if (menuBtn) { ... }
}