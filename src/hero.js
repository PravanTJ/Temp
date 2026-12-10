import * as THREE from 'three';
import { gsap } from 'gsap';

let heroScene, heroCamera, heroRenderer, heroParticles, heroAnimationId;
let mouseX = 0, mouseY = 0, targetX = 0, targetY = 0;

export function initHero() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;

  initThreeScene(canvas);
  createParticles();
  initHeroAnimations();
  initMouseParallax();
  handleResize();
  animate();
}

function initThreeScene(canvas) {
  // Scene
  heroScene = new THREE.Scene();

  // Camera
  heroCamera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  heroCamera.position.z = 50;

  // Renderer
  heroRenderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance'
  });
  heroRenderer.setSize(window.innerWidth, window.innerHeight);
  heroRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  heroRenderer.setClearColor(0x000000, 0);

  // Subtle fog for depth
  heroScene.fog = new THREE.FogExp2(0x050505, 0.015);
}

function createParticles() {
  const particleCount = 3000;
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  const sizes = new Float32Array(particleCount);
  const colors = new Float32Array(particleCount * 3);
  const velocities = new Float32Array(particleCount * 3);
  const alphas = new Float32Array(particleCount);

  const accentColor = new THREE.Color(0x00FF88);
  const warningColor = new THREE.Color(0xFF6B00);
  const whiteColor = new THREE.Color(0xFFFFFF);

  for (let i = 0; i < particleCount; i++) {
    const i3 = i * 3;

    // Distribute in a cylinder/sphere around the center
    const radius = 10 + Math.random() * 40;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i3 + 2] = radius * Math.cos(phi) - 10;

    // Size variation
    sizes[i] = 0.5 + Math.random() * 2;

    // Color variation - mostly white/green with some orange accents
    const colorRand = Math.random();
    let color;
    if (colorRand < 0.6) {
      color = whiteColor.clone().lerp(accentColor, Math.random() * 0.3);
    } else if (colorRand < 0.85) {
      color = accentColor.clone().lerp(whiteColor, Math.random() * 0.5);
    } else {
      color = warningColor.clone().lerp(accentColor, Math.random() * 0.3);
    }
    colors[i3] = color.r;
    colors[i3 + 1] = color.g;
    colors[i3 + 2] = color.b;

    // Velocity for subtle floating
    velocities[i3] = (Math.random() - 0.5) * 0.02;
    velocities[i3 + 1] = (Math.random() - 0.5) * 0.02;
    velocities[i3 + 2] = (Math.random() - 0.5) * 0.02;

    // Alpha
    alphas[i] = 0.3 + Math.random() * 0.7;
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute('velocity', new THREE.BufferAttribute(velocities, 3));
  geometry.setAttribute('alpha', new THREE.BufferAttribute(alphas, 1));

  // Custom shader material for glow effect
  const material = new THREE.PointsMaterial({
    size: 1,
    vertexColors: true,
    transparent: true,
    opacity: 0.8,
    sizeAttenuation: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  heroParticles = new THREE.Points(geometry, material);
  heroScene.add(heroParticles);

  // Add ambient particles - larger, slower
  createAmbientParticles();

  // Add geometric shapes
  createGeometricAccents();
}

function createAmbientParticles() {
  const count = 500;
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const sizes = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    positions[i3] = (Math.random() - 0.5) * 200;
    positions[i3 + 1] = (Math.random() - 0.5) * 200;
    positions[i3 + 2] = (Math.random() - 0.5) * 200 - 50;
    sizes[i] = 2 + Math.random() * 4;
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

  const material = new THREE.PointsMaterial({
    size: 3,
    color: 0x00FF88,
    transparent: true,
    opacity: 0.15,
    sizeAttenuation: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  const ambient = new THREE.Points(geometry, material);
  ambient.userData = { type: 'ambient' };
  heroScene.add(ambient);
}

function createGeometricAccents() {
  // Three rotating rings
  const ringGeometry = new THREE.RingGeometry(15, 16, 64);
  const ringMaterial = new THREE.MeshBasicMaterial({
    color: 0x00FF88,
    transparent: true,
    opacity: 0.05,
    side: THREE.DoubleSide,
    depthWrite: false
  });

  for (let i = 0; i < 3; i++) {
    const ring = new THREE.Mesh(ringGeometry, ringMaterial);
    ring.rotation.x = Math.random() * Math.PI;
    ring.rotation.y = Math.random() * Math.PI;
    ring.scale.setScalar(1 + i * 0.5);
    ring.userData = {
      type: 'ring',
      rotationSpeed: (0.0001 + i * 0.00005) * (Math.random() > 0.5 ? 1 : -1),
      axis: new THREE.Vector3(
        Math.random() - 0.5,
        Math.random() - 0.5,
        Math.random() - 0.5
      ).normalize()
    };
    heroScene.add(ring);
  }

  // Central core glow
  const coreGeometry = new THREE.SphereGeometry(3, 32, 32);
  const coreMaterial = new THREE.MeshBasicMaterial({
    color: 0x00FF88,
    transparent: true,
    opacity: 0.2,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const core = new THREE.Mesh(coreGeometry, coreMaterial);
  core.userData = { type: 'core', pulsePhase: 0 };
  heroScene.add(core);
}

function initHeroAnimations() {
  // Staggered entrance animation
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.fromTo('.hero__badge',
    { y: 20, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.8, delay: 0.2 }
  )
  .fromTo('.hero__title-line',
    { y: '100%', opacity: 0 },
    { y: 0, opacity: 1, duration: 1, stagger: 0.15 }, '-=0.4'
  )
  .fromTo('.hero__subtitle',
    { y: 20, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.8 }, '-=0.6'
  )
  .fromTo('.stat',
    { y: 30, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.6, stagger: 0.1 }, '-=0.4'
  )
  .fromTo('.hero__actions .btn',
    { y: 20, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.6, stagger: 0.1 }, '-=0.3'
  );

  // Counter animation for stats
  animateCounters();
}

function animateCounters() {
  const statValues = document.querySelectorAll('.stat__value[data-target]');

  statValues.forEach((el, index) => {
    const target = parseFloat(el.dataset.target);
    const isDecimal = target % 1 !== 0;

    gsap.to(el, {
      textContent: target,
      duration: 2,
      delay: 1 + index * 0.15,
      ease: 'power2.out',
      snap: { textContent: isDecimal ? 0.1 : 1 },
      onUpdate: function() {
        el.textContent = isDecimal ?
          parseFloat(this.targets()[0].textContent).toFixed(1) :
          Math.round(this.targets()[0].textContent);
      }
    });
  });
}

function initMouseParallax() {
  document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth) - 0.5;
    mouseY = (e.clientY / window.innerHeight) - 0.5;
  });

  document.addEventListener('touchmove', (e) => {
    if (e.touches[0]) {
      mouseX = (e.touches[0].clientX / window.innerWidth) - 0.5;
      mouseY = (e.touches[0].clientY / window.innerHeight) - 0.5;
    }
  }, { passive: true });
}

function animate() {
  heroAnimationId = requestAnimationFrame(animate);

  const time = performance.now() * 0.001;

  // Smooth mouse follow
  targetX += (mouseX - targetX) * 0.05;
  targetY += (mouseY - targetY) * 0.05;

  // Camera subtle movement
  heroCamera.position.x += (targetX * 5 - heroCamera.position.x) * 0.02;
  heroCamera.position.y += (-targetY * 5 - heroCamera.position.y) * 0.02;
  heroCamera.lookAt(0, 0, 0);

  // Animate particles
  if (heroParticles) {
    const positions = heroParticles.geometry.attributes.position.array;
    const velocities = heroParticles.geometry.attributes.velocity.array;
    const count = positions.length / 3;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      // Apply velocity
      positions[i3] += velocities[i3];
      positions[i3 + 1] += velocities[i3 + 1];
      positions[i3 + 2] += velocities[i3 + 2];

      // Subtle orbital motion
      const angle = time * 0.1 + i * 0.01;
      positions[i3] += Math.sin(angle) * 0.005;
      positions[i3 + 1] += Math.cos(angle) * 0.005;

      // Mouse influence
      positions[i3] += targetX * 0.01;
      positions[i3 + 1] += targetY * 0.01;

      // Boundary wrap
      if (positions[i3] > 100) positions[i3] = -100;
      if (positions[i3] < -100) positions[i3] = 100;
      if (positions[i3 + 1] > 100) positions[i3 + 1] = -100;
      if (positions[i3 + 1] < -100) positions[i3 + 1] = 100;
      if (positions[i3 + 2] > 50) positions[i3 + 2] = -50;
      if (positions[i3 + 2] < -100) positions[i3 + 2] = 50;
    }

    heroParticles.geometry.attributes.position.needsUpdate = true;

    // Subtle rotation
    heroParticles.rotation.y += 0.00005;
    heroParticles.rotation.x += 0.00002;
  }

  // Animate scene children (rings, core)
  heroScene.children.forEach(child => {
    if (child.userData.type === 'ring') {
      child.rotateOnWorldAxis(child.userData.axis, child.userData.rotationSpeed);
    } else if (child.userData.type === 'core') {
      child.userData.pulsePhase += 0.02;
      const scale = 1 + Math.sin(child.userData.pulsePhase) * 0.15;
      child.scale.setScalar(scale);
      child.material.opacity = 0.15 + Math.sin(child.userData.pulsePhase) * 0.1;
    } else if (child.userData.type === 'ambient') {
      child.rotation.y += 0.00003;
      child.rotation.x += 0.00001;
    }
  });

  heroRenderer.render(heroScene, heroCamera);
}

function handleResize() {
  window.addEventListener('resize', () => {
    heroCamera.aspect = window.innerWidth / window.innerHeight;
    heroCamera.updateProjectionMatrix();
    heroRenderer.setSize(window.innerWidth, window.innerHeight);
  });
}

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
  if (heroAnimationId) cancelAnimationFrame(heroAnimationId);
  if (heroRenderer) heroRenderer.dispose();
  if (heroParticles) {
    heroParticles.geometry.dispose();
    heroParticles.material.dispose();
  }
  heroScene.children.forEach(child => {
    if (child.geometry) child.geometry.dispose();
    if (child.material) child.material.dispose();
  });
});