import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let techScene, techCamera, techRenderer, techAnimationId;
let bikeModel, hotspots = [];
let activeHotspot = null;

const techData = [
  {
    id: 'supercharger',
    title: 'Centrifugal Supercharger',
    desc: 'Gear-driven impeller spins at 130,000+ RPM. Delivers 2.6 bar boost pressure. Compact, efficient, instantaneous response. No turbo lag—just pure, linear power.',
    specs: ['130,000 RPM', '2.6 bar boost', 'Gear-driven', 'Zero lag'],
    position: { x: -8, y: 3, z: 2 }
  },
  {
    id: 'engine',
    title: '998cc Inline-Four',
    desc: 'Race-derived architecture with forged pistons, titanium valves, and DLC-coated finger followers. 14,000 RPM redline. Engine as stressed member for chassis rigidity.',
    specs: ['Forged pistons', 'Titanium valves', 'DLC coating', '14k RPM'],
    position: { x: 0, y: 1, z: 0 }
  },
  {
    id: 'aero',
    title: 'Integrated Winglets',
    desc: 'Carbon fiber upper cowl generates 28kg downforce at 300 km/h. Ram-air ducts feed supercharger directly. Reduces front-end lift under hard acceleration.',
    specs: ['28kg downforce', 'Carbon fiber', 'Ram-air fed', 'Stability at 400'],
    position: { x: 6, y: 5, z: -3 }
  },
  {
    id: 'suspension',
    title: 'Öhlins TTX36 GP',
    desc: 'Pressurized twin-tube design with separate compression/rebound circuits. 30-click adjusters front/rear. Race-spec internals. Unmatched track feedback.',
    specs: ['TTX tech', '30-click adj', 'Separate circuits', 'Race internals'],
    position: { x: -5, y: -2, z: 4 }
  },
  {
    id: 'brakes',
    title: 'Brembo Stylema M50',
    desc: 'Monobloc 4-piston calipers with 330mm discs. Cornering ABS (KIBS) with lean-angle sensor. Rear 250mm with 2-piston. Carbon-ceramic option available.',
    specs: ['Monobloc 4-pot', '330mm discs', 'KIBS cornering', 'Carbon option'],
    position: { x: 7, y: -1, z: -4 }
  },
  {
    id: 'electronics',
    title: 'Bosch IMU + ECU',
    desc: '6-axis IMU feeds KTRC (9-mode), KLCM (3-mode), KIBS, EBC, KQS. Real-time lean angle, pitch, yaw. Predictive traction control. Race-derived algorithms.',
    specs: ['6-axis IMU', '9-mode KTRC', '3-mode KLCM', 'Predictive TC'],
    position: { x: -3, y: 4, z: -2 }
  }
];

export function initTech() {
  const canvas = document.getElementById('tech-canvas');
  const hotspotsContainer = document.getElementById('tech-hotspots');
  const detailsContainer = document.getElementById('tech-details');

  if (!canvas || !hotspotsContainer || !detailsContainer) return;

  initThreeScene(canvas);
  createBikeSilhouette();
  createHotspots(hotspotsContainer);
  renderTechDetails(detailsContainer);
  initHotspotInteractions();
  handleResize();
  animate();
}

function initThreeScene(canvas) {
  techScene = new THREE.Scene();
  techCamera = new THREE.PerspectiveCamera(50, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
  techCamera.position.set(0, 0, 25);

  techRenderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance'
  });
  techRenderer.setSize(canvas.clientWidth, canvas.clientHeight);
  techRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  techRenderer.setClearColor(0x000000, 0);
  techRenderer.shadowMap.enabled = true;
  techRenderer.shadowMap.type = THREE.PCFSoftShadowMap;

  // Lighting
  const ambient = new THREE.AmbientLight(0xffffff, 0.4);
  techScene.add(ambient);

  const keyLight = new THREE.DirectionalLight(0x00FF88, 1.5);
  keyLight.position.set(10, 15, 10);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  techScene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xFF6B00, 0.5);
  fillLight.position.set(-10, 5, -10);
  techScene.add(fillLight);

  const rimLight = new THREE.DirectionalLight(0xffffff, 0.8);
  rimLight.position.set(0, -10, -15);
  techScene.add(rimLight);

  // Particle field
  createTechParticles();
}

function createBikeSilhouette() {
  // Create a stylized bike silhouette using geometric shapes
  const bikeGroup = new THREE.Group();
  bikeGroup.position.y = -2;

  const material = new THREE.MeshStandardMaterial({
    color: 0x1a1a1a,
    metalness: 0.8,
    roughness: 0.2,
    envMapIntensity: 1
  });

  const accentMaterial = new THREE.MeshStandardMaterial({
    color: 0x00FF88,
    metalness: 0.5,
    roughness: 0.3,
    emissive: 0x00FF88,
    emissiveIntensity: 0.2
  });

  const carbonMaterial = new THREE.MeshStandardMaterial({
    color: 0x0d0d0d,
    metalness: 0.3,
    roughness: 0.7
  });

  // Frame - trellis style
  const frameGroup = new THREE.Group();
  const tubeGeo = new THREE.CylinderGeometry(0.08, 0.08, 1, 8);
  tubeGeo.rotateX(Math.PI / 2);

  // Main frame tubes
  const tubes = [
    { pos: [0, 1, 0], rot: [0, 0, 0], scale: [1, 3, 1] }, // spine
    { pos: [-1.5, 1.5, 0], rot: [0, 0, -0.5], scale: [1, 2, 1] }, // left upper
    { pos: [1.5, 1.5, 0], rot: [0, 0, 0.5], scale: [1, 2, 1] }, // right upper
    { pos: [-1, -1, 0], rot: [0, 0, 0.3], scale: [1, 2.5, 1] }, // left lower
    { pos: [1, -1, 0], rot: [0, 0, -0.3], scale: [1, 2.5, 1] }, // right lower
  ];

  tubes.forEach(t => {
    const mesh = new THREE.Mesh(tubeGeo, material);
    mesh.position.set(...t.pos);
    mesh.rotation.set(...t.rot);
    mesh.scale.set(...t.scale);
    mesh.castShadow = true;
    frameGroup.add(mesh);
  });

  // Engine block
  const engineGeo = new THREE.BoxGeometry(2.5, 1.8, 2);
  const engine = new THREE.Mesh(engineGeo, material);
  engine.position.set(0, 0.5, 0);
  engine.castShadow = true;
  frameGroup.add(engine);

  // Supercharger housing
  const scGeo = new THREE.CylinderGeometry(0.7, 0.9, 1.2, 16);
  const sc = new THREE.Mesh(scGeo, accentMaterial);
  sc.position.set(-2, 2.5, 0);
  sc.rotation.z = Math.PI / 2;
  sc.castShadow = true;
  frameGroup.add(sc);

  // Supercharger pulley
  const pulleyGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.15, 16);
  const pulley = new THREE.Mesh(pulleyGeo, accentMaterial);
  pulley.position.set(-2.7, 2.5, 0);
  pulley.rotation.z = Math.PI / 2;
  frameGroup.add(pulley);

  // Wheels
  const wheelGeo = new THREE.TorusGeometry(2.2, 0.4, 8, 32);
  const frontWheel = new THREE.Mesh(wheelGeo, carbonMaterial);
  frontWheel.position.set(4.5, -1.5, 0);
  frontWheel.rotation.x = Math.PI / 2;
  frontWheel.castShadow = true;
  frameGroup.add(frontWheel);

  const rearWheel = new THREE.Mesh(wheelGeo, carbonMaterial);
  rearWheel.position.set(-4.5, -1.5, 0);
  rearWheel.rotation.x = Math.PI / 2;
  rearWheel.castShadow = true;
  frameGroup.add(rearWheel);

  // Brake discs
  const discGeo = new THREE.CylinderGeometry(1.2, 1.2, 0.05, 24);
  const frontDisc = new THREE.Mesh(discGeo, new THREE.MeshStandardMaterial({ color: 0x333, metalness: 0.9, roughness: 0.1 }));
  frontDisc.position.set(4.5, -1.5, 0.5);
  frontDisc.rotation.x = Math.PI / 2;
  frameGroup.add(frontDisc);

  const rearDisc = new THREE.Mesh(discGeo, new THREE.MeshStandardMaterial({ color: 0x333, metalness: 0.9, roughness: 0.1 }));
  rearDisc.position.set(-4.5, -1.5, 0.5);
  rearDisc.rotation.x = Math.PI / 2;
  frameGroup.add(rearDisc);

  // Brake calipers
  const caliperGeo = new THREE.BoxGeometry(0.8, 1.5, 0.6);
  const frontCaliper = new THREE.Mesh(caliperGeo, accentMaterial);
  frontCaliper.position.set(4.5, -0.5, 0.7);
  frameGroup.add(frontCaliper);

  // Swingarm
  const swingarmGeo = new THREE.BoxGeometry(5, 0.3, 0.4);
  const swingarm = new THREE.Mesh(swingarmGeo, material);
  swingarm.position.set(-1, -1.5, 0);
  swingarm.castShadow = true;
  frameGroup.add(swingarm);

  // Exhaust
  const exhaustGeo = new THREE.CylinderGeometry(0.15, 0.15, 3, 8);
  const exhaust = new THREE.Mesh(exhaustGeo, new THREE.MeshStandardMaterial({
    color: 0x444, metalness: 0.8, roughness: 0.3
  }));
  exhaust.position.set(-2.5, -0.5, -1.5);
  exhaust.rotation.z = -0.3;
  frameGroup.add(exhaust);

  // Winglets (aero)
  const wingGeo = new THREE.BoxGeometry(3, 0.05, 1.5);
  const wing = new THREE.Mesh(wingGeo, carbonMaterial);
  wing.position.set(0, 4, -2);
  wing.rotation.x = -0.2;
  frameGroup.add(wing);

  // Handlebars
  const barGeo = new THREE.CylinderGeometry(0.06, 0.06, 1.5, 8);
  const bars = new THREE.Mesh(barGeo, material);
  bars.position.set(0, 3, 0);
  bars.rotation.z = Math.PI / 2;
  frameGroup.add(bars);

  // Seat/tail
  const tailGeo = new THREE.ConeGeometry(0.5, 2, 8);
  const tail = new THREE.Mesh(tailGeo, carbonMaterial);
  tail.position.set(-3, 1.5, 0);
  tail.rotation.x = -Math.PI / 2;
  tail.rotation.z = -0.3;
  frameGroup.add(tail);

  bikeGroup.add(frameGroup);
  bikeModel = frameGroup;
  techScene.add(bikeGroup);

  // Floating animation
  gsap.to(bikeGroup.position, {
    y: -1.5,
    duration: 3,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1
  });

  gsap.to(bikeGroup.rotation, {
    y: 0.15,
    duration: 4,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1
  });
}

function createTechParticles() {
  const count = 800;
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const colors = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const radius = 15 + Math.random() * 20;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i3 + 2] = radius * Math.cos(phi);
    sizes[i] = 0.3 + Math.random() * 0.5;

    const color = Math.random() > 0.7 ? new THREE.Color(0x00FF88) : new THREE.Color(0xffffff);
    colors[i3] = color.r;
    colors[i3 + 1] = color.g;
    colors[i3 + 2] = color.b;
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const material = new THREE.PointsMaterial({
    size: 0.5,
    vertexColors: true,
    transparent: true,
    opacity: 0.4,
    sizeAttenuation: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  const particles = new THREE.Points(geometry, material);
  particles.userData = { type: 'particles' };
  techScene.add(particles);
}

function createHotspots(container) {
  techData.forEach((data, index) => {
    const hotspot = document.createElement('button');
    hotspot.className = 'hotspot';
    hotspot.dataset.id = data.id;
    hotspot.setAttribute('aria-label', `Explore ${data.title}`);
    hotspot.innerHTML = `
      <svg class="hotspot__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="3"/>
        <path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>
      </svg>
      <span class="hotspot__tooltip">${data.title}</span>
    `;
    hotspot.style.cssText = `
      --x: ${50 + data.position.x * 3}%;
      --y: ${50 - data.position.y * 3}%;
      left: var(--x);
      top: var(--y);
      animation-delay: ${index * 150}ms;
    `;
    container.appendChild(hotspot);
    hotspots.push({ element: hotspot, data, index });
  });

  // Stagger reveal
  gsap.to('.hotspot', {
    scale: 1,
    opacity: 1,
    duration: 0.6,
    ease: 'back.out(1.7)',
    stagger: 0.1,
    scrollTrigger: {
      trigger: '#tech',
      start: 'top 70%'
    }
  });
}

function renderTechDetails(container) {
  container.innerHTML = techData.map((data, index) => `
    <article class="tech-item ${index === 0 ? 'active' : ''}" data-tech-id="${data.id}">
      <h3 class="tech-item__title">${data.title}</h3>
      <p class="tech-item__desc">${data.desc}</p>
      <div class="tech-item__specs">
        ${data.specs.map(spec => `<span class="tech-spec">${spec}</span>`).join('')}
      </div>
    </article>
  `).join('');
}

function initHotspotInteractions() {
  const items = document.querySelectorAll('.tech-item');

  hotspots.forEach(({ element, data }) => {
    element.addEventListener('click', () => activateHotspot(data.id));
    element.addEventListener('mouseenter', () => previewHotspot(data.id));
    element.addEventListener('mouseleave', () => clearPreview());
  });

  function activateHotspot(id) {
    if (activeHotspot === id) return;
    activeHotspot = id;

    // Update hotspot states
    hotspots.forEach(({ element, data: d }) => {
      element.classList.toggle('active', d.id === id);
    });

    // Update detail panels
    items.forEach(item => {
      const isActive = item.dataset.techId === id;
      gsap.to(item, {
        opacity: isActive ? 1 : 0.5,
        x: isActive ? 0 : -20,
        borderColor: isActive ? '#00FF88' : '#222',
        boxShadow: isActive ? '0 0 40px rgba(0, 255, 136, 0.4)' : 'none',
        duration: 0.4,
        ease: 'power2.out'
      });
      item.classList.toggle('active', isActive);
    });
  }

  function previewHotspot(id) {
    if (activeHotspot === id) return;
    const item = document.querySelector(`.tech-item[data-tech-id="${id}"]`);
    if (item) {
      gsap.to(item, {
        opacity: 0.8,
        x: -10,
        borderColor: '#00FF88',
        duration: 0.3,
        ease: 'power2.out'
      });
    }
  }

  function clearPreview() {
    if (!activeHotspot) return;
    items.forEach(item => {
      const isActive = item.dataset.techId === activeHotspot;
      if (!isActive) {
        gsap.to(item, {
          opacity: 0.5,
          x: -20,
          borderColor: '#222',
          duration: 0.3,
          ease: 'power2.out'
        });
      }
    });
  }

  // Auto-rotate through hotspots when idle
  let idleTimer;
  let currentIndex = 0;

  function resetIdleTimer() {
    clearTimeout(idleTimer);
    idleTimer = setTimeout(autoRotate, 5000);
  }

  function autoRotate() {
    if (document.hidden) return;
    currentIndex = (currentIndex + 1) % techData.length;
    activateHotspot(techData[currentIndex].id);
    resetIdleTimer();
  }

  document.addEventListener('mousemove', resetIdleTimer, { passive: true });
  document.addEventListener('scroll', resetIdleTimer, { passive: true });
  resetIdleTimer();
}

function animate() {
  techAnimationId = requestAnimationFrame(animate);

  const time = performance.now() * 0.001;

  // Rotate particle field
  techScene.children.forEach(child => {
    if (child.userData.type === 'particles') {
      child.rotation.y += 0.0001;
      child.rotation.x += 0.00005;
    }
  });

  // Subtle camera drift
  techCamera.position.x = Math.sin(time * 0.1) * 0.5;
  techCamera.position.y = Math.cos(time * 0.07) * 0.3;
  techCamera.lookAt(0, 0, 0);

  techRenderer.render(techScene, techCamera);
}

function handleResize() {
  const canvas = document.getElementById('tech-canvas');
  if (!canvas) return;

  const observer = new ResizeObserver(() => {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    techCamera.aspect = width / height;
    techCamera.updateProjectionMatrix();
    techRenderer.setSize(width, height);
  });
  observer.observe(canvas);
}

window.addEventListener('beforeunload', () => {
  if (techAnimationId) cancelAnimationFrame(techAnimationId);
  if (techRenderer) techRenderer.dispose();
  techScene.children.forEach(child => {
    if (child.geometry) child.geometry.dispose();
    if (child.material) {
      if (Array.isArray(child.material)) {
        child.material.forEach(m => m.dispose());
      } else {
        child.material.dispose();
      }
    }
  });
});