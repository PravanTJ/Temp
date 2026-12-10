import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const specsData = [
  {
    icon: 'engine',
    title: 'Engine',
    value: '998cc',
    desc: 'Liquid-cooled, 4-stroke, in-line four with centrifugal supercharger. The heart of the beast.'
  },
  {
    icon: 'power',
    title: 'Max Power',
    value: '326 HP',
    desc: 'At 14,000 RPM. Ram air intake boosts to 310 HP without ram effect. Unprecedented for production.'
  },
  {
    icon: 'torque',
    title: 'Max Torque',
    value: '165 Nm',
    desc: 'At 12,500 RPM. Linear delivery across the rev range. Violent acceleration on demand.'
  },
  {
    icon: 'transmission',
    title: 'Transmission',
    value: '6-Speed',
    desc: 'Dog-ring engagement with Kawasaki Quick Shifter (KQS). Seamless upshifts/downshifts without clutch.'
  },
  {
    icon: 'chassis',
    title: 'Frame',
    value: 'Trellis',
    desc: 'High-tensile steel trellis frame. Engine as stressed member. Optimized rigidity for 400 km/h stability.'
  },
  {
    icon: 'suspension',
    title: 'Suspension',
    value: 'Öhlins TTX',
    desc: 'F: 43mm inverted fork, R: TTX36 GP shock. Fully adjustable. Race-spec damping for track dominance.'
  },
  {
    icon: 'brakes',
    title: 'Brakes',
    value: 'Brembo M50',
    desc: 'F: Dual 330mm discs, 4-piston monobloc calipers. R: Single 250mm, 2-piston. KIBS cornering ABS.'
  },
  {
    icon: 'electronics',
    title: 'Electronics',
    value: 'KLCM/KTRC/KIBS',
    desc: 'Launch control, 9-mode traction control, cornering ABS, engine brake control, quick shifter.'
  },
  {
    icon: 'aero',
    title: 'Aerodynamics',
    value: 'Integrated Wings',
    desc: 'Upper cowl wings generate downforce at speed. Ram-air ducts feed supercharger. Carbon fiber aero.'
  }
];

const iconSVGs = {
  engine: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="24" height="24"><path d="M8 2v4M16 2v4M3 8h18M5 8v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8"/><circle cx="8" cy="16" r="2"/><circle cx="16" cy="16" r="2"/></svg>`,
  power: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="24" height="24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/><line x1="15.5" y1="9" x2="19" y2="5.5"/><line x1="18" y1="9" x2="21.5" y2="5.5"/></svg>`,
  torque: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="24" height="24"><path d="M12 2a10 10 0 1 0 10 10"/><path d="M12 6v6l4 2"/></svg>`,
  transmission: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="24" height="24"><circle cx="6" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><path d="M9 6a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3"/></svg>`,
  chassis: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="24" height="24"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  suspension: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="24" height="24"><path d="M12 2v4M12 18v4M4 12H2M22 12h-2"/><path d="M8 12a4 4 0 1 0 8 0 4 4 0 0 0-8 0z"/></svg>`,
  brakes: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="24" height="24"><circle cx="12" cy="12" r="10"/><path d="M12 6v12M6 12h12"/></svg>`,
  electronics: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="24" height="24"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/></svg>`,
  aero: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="24" height="24"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M3.27 6.96L12 12.01 20.73 6.96"/><path d="M12 22.08V12"/></svg>`
};

export function initSpecs() {
  const grid = document.getElementById('specs-grid');
  if (!grid) return;

  // Render spec cards
  grid.innerHTML = specsData.map((spec, index) => `
    <article class="spec-card reveal reveal-delay-${(index % 4) + 1}" style="--delay: ${index * 100}ms">
      <div class="spec-card__icon" aria-hidden="true">${iconSVGs[spec.icon]}</div>
      <h3 class="spec-card__title">${spec.title}</h3>
      <div class="spec-card__value">${spec.value}</div>
      <p class="spec-card__desc">${spec.desc}</p>
    </article>
  `).join('');

  // ScrollTrigger animations
  gsap.utils.toArray('.spec-card').forEach((card, index) => {
    gsap.fromTo(card,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  });
}