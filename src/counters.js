import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initCounters() {
  // Hero stats counters (already handled in hero.js)
  // This handles any additional counters on the page

  const counters = document.querySelectorAll('[data-counter]');

  counters.forEach(counter => {
    const target = parseFloat(counter.dataset.counter);
    const isDecimal = target % 1 !== 0;
    const duration = parseFloat(counter.dataset.duration) || 2;
    const prefix = counter.dataset.prefix || '';
    const suffix = counter.dataset.suffix || '';

    ScrollTrigger.create({
      trigger: counter,
      start: 'top 85%',
      onEnter: () => animateCounter(counter, target, isDecimal, duration, prefix, suffix),
      once: true
    });
  });
}

function animateCounter(el, target, isDecimal, duration, prefix, suffix) {
  const obj = { value: 0 };

  gsap.to(obj, {
    value: target,
    duration,
    ease: 'power2.out',
    onUpdate: () => {
      const val = isDecimal ? obj.value.toFixed(1) : Math.round(obj.value);
      el.textContent = `${prefix}${val}${suffix}`;
    }
  });
}

// Export for manual use
export function animateCounterManual(el, target, options = {}) {
  const { duration = 2, isDecimal = false, prefix = '', suffix = '', ease = 'power2.out' } = options;
  animateCounter(el, target, isDecimal, duration, prefix, suffix);
}