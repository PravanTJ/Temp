import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const legacyData = [
  {
    year: '1984',
    title: 'Ninja 900 (GPz900R)',
    desc: 'The original Ninja. Liquid-cooled 16-valve inline-four. 151 HP. First production bike over 150 mph. Changed everything.'
  },
  {
    year: '1990',
    title: 'ZZ-R1100 (ZX-11)',
    desc: 'Ram-air induction. 147 HP. Held top speed record (176 mph) for 11 years. The ultimate sport-tourer.'
  },
  {
    year: '1998',
    title: 'ZX-9R',
    desc: 'Compact chassis. Centralized mass. 130 HP. Redefined middleweight sportbike handling. World Superbike champion.'
  },
  {
    year: '2003',
    title: 'ZX-6RR',
    desc: 'Radial-mount brakes. Inverted forks. 136 HP. 600cc supersport benchmark. AMA Supersport domination.'
  },
  {
    year: '2007',
    title: 'ZX-10R (Gen 3)',
    desc: 'Crossplane crankshaft. 198 HP. Narrow chassis. World Superbike titles with Sykes and Rea. The modern superbike.'
  },
  {
    year: '2015',
    title: 'Ninja H2 / H2R',
    desc: 'Supercharged. 200 HP (H2) / 310 HP (H2R). Centrifugal supercharger. Carbon fiber wings. The game changer.'
  },
  {
    year: '2022',
    title: 'Ninja H2R (Current)',
    desc: '326 HP. 400 km/h. Ram-air boost. Brembo Stylema. Öhlins TTX. Bosch 6-axis IMU. The ultimate track weapon.'
  }
];

export function initLegacy() {
  const container = document.getElementById('legacy-timeline');
  if (!container) return;

  container.innerHTML = legacyData.map((item, index) => `
    <div class="timeline-item reveal reveal-delay-${(index % 2) + 1}" data-index="${index}">
      <div class="timeline-item__content">
        <div class="timeline-item__year">${item.year}</div>
        <h3 class="timeline-item__title">${item.title}</h3>
        <p class="timeline-item__desc">${item.desc}</p>
      </div>
    </div>
  `).join('');

  // ScrollTrigger animations
  gsap.utils.toArray('.timeline-item').forEach((item, index) => {
    gsap.fromTo(item,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: item,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  });

  // Parallax effect on timeline line
  const line = document.querySelector('.legacy__timeline::before');
  if (line) {
    gsap.to(line, {
      scaleY: 1,
      duration: 2,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '#legacy',
        start: 'top 80%',
        end: 'bottom 20%',
        scrub: 1
      }
    });
  }
}