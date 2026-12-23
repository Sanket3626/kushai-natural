(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const ORCHARD_LIGHTS = {
    core: 0xe8a735,
    coreEmissive: 0x6b3f08,
    ring: 0xf7ca63,
    leaf: 0x2c8a56,
    lightA: 0xffe08a,
    lightB: 0x56c77c,
    particle: 0xf8d77a
  };

  // Scroll Progress Bar
  const scrollProgress = document.getElementById('scrollProgress');
  function updateScrollProgress() {
    if (!scrollProgress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
    scrollProgress.style.width = `${pct.toFixed(2)}%`;
  }
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  // Scroll Reveal
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -28px 0px' });
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // Global Pointer Aura, Hero Spotlight & Tap Ripples
  const pointerAura = document.getElementById('pointerAura');
  const heroSection = document.getElementById('home');
  let targetX = window.innerWidth * 0.68;
  let targetY = window.innerHeight * 0.35;
  let auraX = targetX;
  let auraY = targetY;

  if (!prefersReducedMotion) {
    window.addEventListener('pointermove', (e) => {
      document.body.classList.add('has-pointer');
      targetX = e.clientX;
      targetY = e.clientY;
      if (heroSection) {
        const rect = heroSection.getBoundingClientRect();
        if (e.clientY >= rect.top && e.clientY <= rect.bottom) {
          const px = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 100;
          const py = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 100;
          heroSection.style.setProperty('--hero-mx', `${px.toFixed(1)}%`);
          heroSection.style.setProperty('--hero-my', `${py.toFixed(1)}%`);
        }
      }
    }, { passive: true });

    const tickAura = () => {
      auraX += (targetX - auraX) * 0.12;
      auraY += (targetY - auraY) * 0.12;
      if (pointerAura) {
        pointerAura.style.transform = `translate3d(${auraX}px, ${auraY}px, 0) translate(-50%, -50%)`;
      }
      requestAnimationFrame(tickAura);
    };
    requestAnimationFrame(tickAura);

    window.addEventListener('pointerdown', (e) => {
      const tag = e.target && e.target.tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
      const ripple = document.createElement('span');
      ripple.className = 'touch-ripple';
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      document.body.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
    }, { passive: true });
  }

  // 3D Tilt & Specular Lighting Glare on Cards
  const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
  document.querySelectorAll('.tilt-card').forEach((card) => {
    if (prefersReducedMotion) return;

    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const y = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      card.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
      card.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);

      if (!isCoarsePointer) {
        const rotateY = (x - 0.5) * 9;
        const rotateX = (0.5 - y) * 9;
        card.classList.add('is-tilting');
        card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`;
      }
    }, { passive: true });

    const reset = () => {
      card.classList.remove('is-tilting');
      card.style.transform = '';
    };
    card.addEventListener('pointerleave', reset);
    card.addEventListener('pointercancel', reset);
  });

  // 3D Harvest & Botanical Scene + Interactive 3D Hero Photo Card
  const stage = document.getElementById('hero3dStage');
  const canvas = document.getElementById('kushai3dCanvas');
  const stageCard = document.getElementById('stage3dCard');

  if (stage && stageCard && !prefersReducedMotion) {
    let cardRx = 0;
    let cardRy = 0;
    let draggingCard = false;
    let startX = 0;
    let startY = 0;

    stage.addEventListener('pointerdown', (e) => {
      draggingCard = true;
      startX = e.clientX;
      startY = e.clientY;
    });
    window.addEventListener('pointerup', () => {
      draggingCard = false;
      cardRx = 0;
      cardRy = 0;
      stageCard.style.transform = '';
    });
    stage.addEventListener('pointermove', (e) => {
      const rect = stage.getBoundingClientRect();
      const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(rect.width, 1)));
      const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / Math.max(rect.height, 1)));
      stageCard.style.setProperty('--sx', `${(nx * 100).toFixed(1)}%`);
      stageCard.style.setProperty('--sy', `${(ny * 100).toFixed(1)}%`);

      if (draggingCard) {
        cardRy = Math.max(-24, Math.min(24, (e.clientX - startX) * 0.16));
        cardRx = Math.max(-18, Math.min(18, (startY - e.clientY) * 0.16));
      } else {
        cardRy = (nx - 0.5) * 14;
        cardRx = (0.5 - ny) * 12;
      }
      stageCard.style.transform = `rotateX(${cardRx.toFixed(2)}deg) rotateY(${cardRy.toFixed(2)}deg) translateZ(14px)`;
    }, { passive: true });
    stage.addEventListener('pointerleave', () => {
      if (!draggingCard) stageCard.style.transform = '';
    });
  }

  function initThreeScene() {
    if (!stage || !canvas || typeof window.THREE === 'undefined') return false;

    const THREE = window.THREE;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch (_) {
      return false;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, stage.clientWidth / Math.max(stage.clientHeight, 1), 0.1, 100);
    camera.position.set(0, 0.15, 7.0);

    const resize = () => {
      const w = stage.clientWidth;
      const h = Math.max(stage.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    resize();
    window.addEventListener('resize', resize);

    const palette = ORCHARD_LIGHTS;

    scene.add(new THREE.AmbientLight(0xffffff, 0.9));
    const lightA = new THREE.PointLight(palette.lightA, 42, 18, 1.4);
    lightA.position.set(3.0, 2.5, 4.2);
    scene.add(lightA);

    const lightB = new THREE.PointLight(palette.lightB, 30, 18, 1.4);
    lightB.position.set(-3.2, -2.0, 3.2);
    scene.add(lightB);

    const root = new THREE.Group();
    scene.add(root);

    // Golden Honey Nectar Core
    const coreMat = new THREE.MeshStandardMaterial({
      color: palette.core,
      emissive: palette.coreEmissive,
      emissiveIntensity: 0.85,
      roughness: 0.16,
      metalness: 0.55
    });
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.95, 2), coreMat);
    root.add(core);

    // Botanical Leaf Wireframe Aura
    const cageMat = new THREE.MeshBasicMaterial({
      color: palette.leaf,
      wireframe: true,
      transparent: true,
      opacity: 0.55
    });
    const cage = new THREE.Mesh(new THREE.IcosahedronGeometry(1.25, 0), cageMat);
    root.add(cage);

    const ringMat = new THREE.MeshStandardMaterial({
      color: palette.ring,
      emissive: 0x3b2608,
      emissiveIntensity: 0.3,
      metalness: 0.82,
      roughness: 0.22
    });

    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.82, 0.04, 18, 92), ringMat);
    ring1.rotation.x = Math.PI * 0.3;
    root.add(ring1);

    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.26, 0.03, 18, 104), ringMat);
    ring2.rotation.y = Math.PI * 0.35;
    root.add(ring2);

    // Orbiting Harvest Orbs (Mango, Turmeric, Chilli, Leaf, Honey)
    const orbGroup = new THREE.Group();
    const orbColors = [0xeb842b, 0x38945b, 0xf2b538, 0xc83e2d, 0xf7ca63, 0x4ca86c];
    const orbGeo = new THREE.SphereGeometry(0.16, 20, 20);
    orbColors.forEach((col, i) => {
      const mat = new THREE.MeshStandardMaterial({
        color: col,
        roughness: 0.25,
        metalness: 0.35
      });
      const orb = new THREE.Mesh(orbGeo, mat);
      const a = (i / orbColors.length) * Math.PI * 2;
      orb.position.set(Math.cos(a) * 2.15, Math.sin(a * 2) * 0.75, Math.sin(a) * 1.9);
      orbGroup.add(orb);
    });
    root.add(orbGroup);

    // Sunlit Pollen Particles
    const pCount = 190;
    const pos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i += 1) {
      pos[i * 3] = (Math.random() - 0.5) * 9.2;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 7.2;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 5.8;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pMat = new THREE.PointsMaterial({ color: palette.particle, size: 0.065, transparent: true, opacity: 0.88 });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let velX = 0;
    let velY = 0;
    let pNormX = 0;
    let pNormY = 0;
    let burst = 0;

    stage.addEventListener('pointerdown', (e) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      burst = 1.0;
    });
    window.addEventListener('pointerup', () => { isDragging = false; });
    stage.addEventListener('pointermove', (e) => {
      const rect = stage.getBoundingClientRect();
      pNormX = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      pNormY = -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);
      if (isDragging) {
        velY += (e.clientX - lastX) * 0.0085;
        velX += (e.clientY - lastY) * 0.0085;
        lastX = e.clientX;
        lastY = e.clientY;
      }
    }, { passive: true });

    const clock = new THREE.Clock();
    const loop = () => {
      requestAnimationFrame(loop);
      if (document.hidden) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;
      burst *= 0.94;
      const mult = prefersReducedMotion ? 0 : 1 + burst * 2.1;

      if (!prefersReducedMotion) {
        core.rotation.y += dt * 0.45 * mult;
        core.rotation.x += dt * 0.22 * mult;
        cage.rotation.y -= dt * 0.3 * mult;
        ring1.rotation.z += dt * 0.34 * mult;
        ring2.rotation.x += dt * 0.26 * mult;
        orbGroup.rotation.y += dt * 0.52 * mult;
        particles.rotation.y += dt * 0.05;
        particles.position.y = Math.sin(t * 0.45) * 0.14;
      }

      root.rotation.y += velY + (pNormX * 0.35 - root.rotation.y) * 0.025;
      root.rotation.x += velX + (pNormY * 0.22 - root.rotation.x) * 0.025;
      velX *= 0.92;
      velY *= 0.92;

      lightA.position.x = 2.6 + pNormX * 2.3 + Math.cos(t * 0.7) * 0.5;
      lightA.position.y = 2.1 + pNormY * 1.9 + Math.sin(t * 0.8) * 0.5;
      lightA.intensity = 42 + burst * 24;

      const sRatio = Math.min(1, window.scrollY / 680);
      camera.position.z = 7.0 + sRatio * 0.6;
      renderer.render(scene, camera);
    };
    loop();
    return true;
  }

  function initFallbackCanvas3D() {
    if (!stage || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let rotY = 0;
    let velY = 0.008;
    let dragging = false;
    let lastX = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = stage.clientWidth * dpr;
      canvas.height = Math.max(stage.clientHeight, 1) * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    stage.addEventListener('pointerdown', (e) => { dragging = true; lastX = e.clientX; velY = 0.05; });
    window.addEventListener('pointerup', () => { dragging = false; });
    stage.addEventListener('pointermove', (e) => {
      if (dragging) { velY = (e.clientX - lastX) * 0.004; lastX = e.clientX; }
    }, { passive: true });

    const draw = () => {
      requestAnimationFrame(draw);
      if (document.hidden) return;
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2 - 12;
      if (!prefersReducedMotion) { rotY += 0.007 + velY; velY *= 0.94; }

      const grad = ctx.createRadialGradient(cx, cy, 8, cx, cy, 160);
      grad.addColorStop(0, 'rgba(247, 202, 99, 0.42)');
      grad.addColorStop(0.55, 'rgba(56, 122, 78, 0.2)');
      grad.addColorStop(1, 'rgba(7, 26, 16, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, 160, 0, Math.PI * 2);
      ctx.fill();

      [140, 102].forEach((r, idx) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(rotY * (idx === 0 ? 0.55 : -0.65));
        ctx.scale(1, 0.48 + idx * 0.16);
        ctx.strokeStyle = idx === 0 ? 'rgba(247, 202, 99, 0.78)' : 'rgba(121, 212, 146, 0.6)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      });
    };
    draw();
  }

  window.addEventListener('DOMContentLoaded', () => {
    if (!initThreeScene()) initFallbackCanvas3D();
  });
})();

