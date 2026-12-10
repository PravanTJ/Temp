import './styles/main.css';
import { initHero } from './hero.js';
import { initSpecs } from './specs.js';
import { initTech } from './tech.js';
import { initGallery } from './gallery.js';
import { initLegacy } from './legacy.js';
import { initCTA } from './cta.js';
import { initScrollReveal } from './scroll-reveal.js';
import { initNav } from './nav.js';
import { initCounters } from './counters.js';
import { initSound } from './sound.js';

// Initialize all modules when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initHero();
  initSpecs();
  initTech();
  initGallery();
  initLegacy();
  initCTA();
  initScrollReveal();
  initCounters();
  initSound();
});

// Handle page visibility for performance
document.addEventListener('visibilitychange', () => {
  document.body.classList.toggle('paused', document.hidden);
});

// Global error boundary
window.addEventListener('error', (e) => {
  console.error('Global error:', e.error);
});

window.addEventListener('unhandledrejection', (e) => {
  console.error('Unhandled rejection:', e.reason);
});