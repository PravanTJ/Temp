import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let ctaScene, ctaCamera, ctaRenderer, ctaAnimationId;
let ctaParticles, ctaRings;

export function initCTA() {
  const canvas = document.getElementById('cta-canvas');
  if (!canvas) return;

  initThreeScene(canvas);
  createCTAParticles();
  createCTARings();
  initCTAAnimations();
  handleResize();
  animate();
}

function initThreeScene(canvas) {
  ctaScene = new THREE.Scene();
  ctaCamera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  ctaCamera.position.z = 40;

  ctaRenderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance'
  });
  ctaRenderer.setSize(window.innerWidth, window.innerHeight);
  ctaRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  ctaRenderer.setClearColor(0x000000, 0);

  ctaScene.fog = new THREE.FogExp2(0x050505, 0.01);
}

function createCTAParticles() {
  const count = 2000;
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const colors = new Float32Array(count * 3);
  const velocities = new Float32Array(count * 3);
  const phases = new Float32Array(count);

  const accentColor = new THREE.Color(0x00FF88);
  const warningColor = new THREE.Color(0xFF6B00);

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;

    // Spiral galaxy formation
    const radius = 5 + Math.random() * 35;
    const theta = Math.random() * Math.PI * 4;
    const spiralArm = Math.floor(Math.random() * 3);
    const armOffset = spiralArm * (Math.PI * 2 / 3);

    positions[i3] = radius * Math.cos(theta + armOffset) + (Math.random() - 0.5) * 3;
    positions[i3 + 1] = radius * Math.sin(theta + armOffset) + (Math.random() - 0.5) * 3;
    positions[i3 + 2] = (Math.random() - 0.5) * 20;

    sizes[i] = 0.3 + Math.random() * 1.5;

    const color = accentColor.clone().lerp(warningColor, Math.random() * 0.4);
    colors[i3] = color.r;
    colors[i3 + 1] = color.g;
    colors[i3 + 2] = color.b;

    velocities[i3] = Math.cos(theta) * 0.002;
    velocities[i3 + 1] = Math.sin(theta) * 0.002;
    velocities[i3 + 2] = (Math.random() - 0.5) * 0.001;

    phases[i] = Math.random() * Math.PI * 2;
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute('velocity', new THREE.BufferAttribute(velocities, 3));
  geometry.setAttribute('phase', new THREE.BufferAttribute(phases, 1));

  const material = new THREE.PointsMaterial({
    size: 1,
    vertexColors: true,
    transparent: true,
    opacity: 0.6,
    sizeAttenuation: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  ctaParticles = new THREE.Points(geometry, material);
  ctaScene.add(ctaParticles);
}

function createCTARings() {
  ctaRings = [];

  for (let i = 0; i < 5; i++) {
    const ringGeo = new THREE.RingGeometry(8 + i * 4, 8.5 + i * 4, 128);
    const ringMat = new THREE.MeshBasicMaterial({
      color: i % 2 === 0 ? 0x00FF88 : 0xFF6B00,
      transparent: true,
      opacity: 0.08,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = -Math.PI / 2 + (Math.random() - 0.5) * 0.5;
    ring.rotation.z = Math.random() * Math.PI;
    ring.userData = {
      rotationSpeed: (0.0002 + i * 0.0001) * (Math.random() > 0.5 ? 1 : -1),
      pulsePhase: Math.random() * Math.PI * 2,
      baseScale: 1
    };
    ctaScene.add(ring);
    ctaRings.push(ring);
  }
}

function initCTAAnimations() {
  gsap.fromTo('.cta__title',
    { y: 40, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#cta',
        start: 'top 75%'
      }
    }
  );

  gsap.fromTo('.cta__desc',
    { y: 30, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.8,
      delay: 0.2,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#cta',
        start: 'top 75%'
      }
    }
  );

  gsap.fromTo('.cta__actions .btn',
    { y: 30, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.6,
      stagger: 0.1,
      delay: 0.4,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#cta',
        start: 'top 75%'
      }
    }
  );
}

function animate() {
  ctaAnimationId = requestAnimationFrame(animate);

  const time = performance.now() * 0.001;

  // Animate spiral particles
  if (ctaParticles) {
    const positions = ctaParticles.geometry.attributes.position.array;
    const velocities = ctaParticles.geometry.attributes.velocity.array;
    const phases = ctaParticles.geometry.attributes.phase.array;
    const count = positions.length / 3;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      // Spiral motion
      positions[i3] += velocities[i3];
      positions[i3 + 1] += velocities[i3 + 1];
      positions[i3 + 2] += velocities[i3 + 2] + Math.sin(time + phases[i]) * 0.002;

      // Pulse size
      const pulse = Math.sin(time * 2 + phases[i]) * 0.1;

      // Boundary
      const dist = Math.sqrt(positions[i3] ** 2 + positions[i3 + 1] ** 2);
      if (dist > 50) {
        const angle = Math.atan2(positions[i3 + 1], positions[i3]);
        positions[i3] = Math.cos(angle) * 5;
        positions[i3 + 1] = Math.sin(angle) * 5;
        positions[i3 + 2] = (Math.random() - 0.5) * 20;
      }
    }

    ctaParticles.geometry.attributes.position.needsUpdate = true;
    ctaParticles.rotation.y += 0.0001;
  }

  // Animate rings
  ctaRings.forEach((ring, i) => {
    ring.rotation.z += ring.userData.rotationSpeed;
    ring.userData.pulsePhase += 0.01;
    const scale = ring.userData.baseScale + Math.sin(ring.userData.pulsePhase) * 0.05;
    ring.scale.setScalar(scale);
    ring.material.opacity = 0.06 + Math.sin(ring.userData.pulsePhase) * 0.03;
  });

  ctaRenderer.render(ctaScene, ctaCamera);
}

function handleResize() {
  window.addEventListener('resize', () => {
    ctaCamera.aspect = window.innerWidth / window.innerHeight;
    ctaCamera.updateProjectionMatrix();
    ctaRenderer.setSize(window.innerWidth, window.innerHeight);
  });
}

window.addEventListener('beforeunload', () => {
  if (ctaAnimationId) cancelAnimationFrame(ctaAnimationId);
  if (ctaRenderer) ctaRenderer.dispose();
  if (ctaParticles) {
    ctaParticles.geometry.dispose();
    ctaParticles.material.dispose();
  }
  ctaRings.forEach(ring => {
    ring.geometry.dispose();
    ring.material.dispose();
  });
});