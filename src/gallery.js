import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const galleryData = [
  {
    title: 'Carbon Fiber Bodywork',
    desc: 'Hand-laid carbon fiber. Every panel optimized for aero.',
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=800&h=500&fit=crop'
  },
  {
    title: 'Supercharger Detail',
    desc: 'The heart of 326 HP. Precision engineering at 130,000 RPM.',
    image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800&h=500&fit=crop'
  },
  {
    title: 'Öhlins TTX Suspension',
    desc: 'Race-spec damping. 30-click precision adjustment.',
    image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&h=500&fit=crop'
  },
  {
    title: 'Brembo Stylema Calipers',
    desc: 'Monobloc 4-piston. Unmatched stopping power.',
    image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800&h=500&fit=crop'
  },
  {
    title: 'Integrated Winglets',
    desc: '28kg downforce at 300 km/h. Carbon fiber aero.',
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=800&h=500&fit=crop'
  },
  {
    title: 'Track Focused Cockpit',
    desc: 'Minimalist. Purpose-built. Zero distractions.',
    image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800&h=500&fit=crop'
  }
];

let currentSlide = 0;
let isTransitioning = false;

export function initGallery() {
  const track = document.getElementById('gallery-track');
  const dotsContainer = document.getElementById('gallery-dots');
  const prevBtn = document.getElementById('gallery-prev');
  const nextBtn = document.getElementById('gallery-next');

  if (!track || !dotsContainer) return;

  renderSlides(track);
  renderDots(dotsContainer);
  initControls(prevBtn, nextBtn, dotsContainer);
  initTouchSwipe(track);
  initScrollReveal();
}

function renderSlides(track) {
  track.innerHTML = galleryData.map((slide, index) => `
    <div class="gallery__slide" data-index="${index}">
      <img src="${slide.image}" alt="${slide.title}" loading="lazy">
      <div class="gallery__slide-info">
        <h3 class="gallery__slide-title">${slide.title}</h3>
        <p class="gallery__slide-desc">${slide.desc}</p>
      </div>
    </div>
  `).join('');
}

function renderDots(container) {
  container.innerHTML = galleryData.map((_, index) => `
    <button class="gallery__dot ${index === 0 ? 'active' : ''}" data-index="${index}" aria-label="Go to slide ${index + 1}"></button>
  `).join('');
}

function initControls(prevBtn, nextBtn, dotsContainer) {
  const slides = document.querySelectorAll('.gallery__slide');
  const dots = dotsContainer.querySelectorAll('.gallery__dot');

  function goToSlide(index, direction = 1) {
    if (isTransitioning || index === currentSlide) return;
    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;

    isTransitioning = true;
    const currentEl = slides[currentSlide];
    const nextEl = slides[index];

    // Animate out current
    gsap.to(currentEl, {
      x: direction > 0 ? -100 : 100,
      opacity: 0,
      duration: 0.5,
      ease: 'power3.inOut'
    });

    // Prepare next
    gsap.set(nextEl, { x: direction > 0 ? 100 : -100, opacity: 0, zIndex: 10 });
    gsap.to(nextEl, {
      x: 0,
      opacity: 1,
      duration: 0.5,
      ease: 'power3.inOut',
      onComplete: () => {
        gsap.set(currentEl, { zIndex: 1 });
        gsap.set(nextEl, { zIndex: 5 });
        isTransitioning = false;
      }
    });

    // Update dots
    dots.forEach((dot, i) => dot.classList.toggle('active', i === index));

    currentSlide = index;
  }

  prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1, -1));
  nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1, 1));

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => goToSlide(index, index > currentSlide ? 1 : -1));
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') goToSlide(currentSlide - 1, -1);
    if (e.key === 'ArrowRight') goToSlide(currentSlide + 1, 1);
  });

  // Auto-advance
  let autoTimer;
  function resetAuto() {
    clearTimeout(autoTimer);
    autoTimer = setTimeout(() => goToSlide(currentSlide + 1, 1), 6000);
  }

  track.addEventListener('mouseenter', () => clearTimeout(autoTimer));
  track.addEventListener('mouseleave', resetAuto);
  resetAuto();
}

function initTouchSwipe(track) {
  let startX = 0;
  let startTime = 0;

  track.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
    startTime = Date.now();
  }, { passive: true });

  track.addEventListener('touchend', (e) => {
    const endX = e.changedTouches[0].clientX;
    const deltaX = startX - endX;
    const deltaTime = Date.now() - startTime;

    if (Math.abs(deltaX) > 50 && deltaTime < 300) {
      if (deltaX > 0) goToSlide(currentSlide + 1, 1);
      else goToSlide(currentSlide - 1, -1);
    }
  }, { passive: true });
}

function initScrollReveal() {
  gsap.fromTo('.gallery__slide',
    { y: 40, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.8,
      ease: 'power3.out',
      stagger: 0.1,
      scrollTrigger: {
        trigger: '#gallery',
        start: 'top 75%',
        toggleActions: 'play none none reverse'
      }
    }
  );
}