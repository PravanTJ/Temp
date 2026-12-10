import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initScrollReveal() {
  // Generic reveal for elements with .reveal class
  gsap.utils.toArray('.reveal:not(.reveal-initialized)').forEach((el) => {
    el.classList.add('reveal-initialized');

    const delay = parseInt(el.style.getPropertyValue('--delay')) || 0;

    gsap.fromTo(el,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        delay: delay / 1000,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  });

  // Section headers
  gsap.utils.toArray('.section-header').forEach((header) => {
    const tag = header.querySelector('.section-tag');
    const title = header.querySelector('.section-title');
    const desc = header.querySelector('.section-desc');

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: header,
        start: 'top 80%',
        toggleActions: 'play none none reverse'
      }
    });

    if (tag) tl.fromTo(tag, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' });
    if (title) tl.fromTo(title, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, '-=0.3');
    if (desc) tl.fromTo(desc, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, '-=0.4');
  });

  // Footer
  gsap.utils.toArray('.footer__brand, .footer__nav-col').forEach((el, index) => {
    gsap.fromTo(el,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        delay: index * 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#footer',
          start: 'top 90%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  });

  // Refresh ScrollTrigger on load
  ScrollTrigger.refresh();
}

// Export for manual triggering
export function refreshScrollTriggers() {
  ScrollTrigger.refresh();
}

export function killScrollTriggers() {
  ScrollTrigger.getAll().forEach(st => st.kill());
}