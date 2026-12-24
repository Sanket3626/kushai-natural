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

  // Scroll Progress Bar & Staggered Reveal
  const scrollProgress = document.getElementById('scrollProgress');
  function updateScrollProgress() {
    if (!scrollProgress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
    scrollProgress.style.width = `${pct.toFixed(2)}%`;
  }
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, idx) => {
        if (entry.isIntersecting) {
          entry.target.style.transitionDelay = `${Math.min(idx * 45, 220)}ms`;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // Subtle Pointer Ambient Glow & Tap Ripples
  const pointerAura = document.getElementById('pointerAura');
  const heroSection = document.getElementById('home');
  let targetX = window.innerWidth * 0.68;
  let targetY = window.innerHeight * 0.35;
  let auraX = targetX;
  let auraY = targetY;
  let globalNormX = 0;
  let globalNormY = 0;

  if (!prefersReducedMotion) {
    window.addEventListener('pointermove', (e) => {
      document.body.classList.add('has-pointer');
      targetX = e.clientX;
      targetY = e.clientY;
      globalNormX = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      globalNormY = -((e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1);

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
      auraX += (targetX - auraX) * 0.1;
      auraY += (targetY - auraY) * 0.1;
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

  // Smooth 3D Tilt on Cards (No Photo Wash)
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
        const rotateY = (x - 0.5) * 7.5;
        const rotateX = (0.5 - y) * 7.5;
        card.classList.add('is-tilting');
        card.style.transform = `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`;
      }
    }, { passive: true });

    const reset = () => {
      card.classList.remove('is-tilting');
      card.style.transform = '';
    };
    card.addEventListener('pointerleave', reset);
    card.addEventListener('pointercancel', reset);
  });

  // Silky-Smooth Lerp Spring Physics for 3D Honey Showcase Card
  const stage = document.getElementById('hero3dStage');
  const stageCard = document.getElementById('stage3dCard');

  if (stage && stageCard && !prefersReducedMotion) {
    let targetRx = 0;
    let targetRy = 0;
    let curRx = 0;
    let curRy = 0;
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let hovered = false;

    stage.addEventListener('pointerdown', (e) => {
      dragging = true;
      startX = e.clientX;
      startY = e.clientY;
    });
    window.addEventListener('pointerup', () => {
      dragging = false;
      if (!hovered) {
        targetRx = 0;
        targetRy = 0;
      }
    });
    stage.addEventListener('pointerenter', () => { hovered = true; });
    stage.addEventListener('pointerleave', () => {
      hovered = false;
      if (!dragging) {
        targetRx = 0;
        targetRy = 0;
      }
    });
    stage.addEventListener('pointermove', (e) => {
      const rect = stage.getBoundingClientRect();
      const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(rect.width, 1)));
      const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / Math.max(rect.height, 1)));
      if (dragging) {
        targetRy = Math.max(-22, Math.min(22, (e.clientX - startX) * 0.14));
        targetRx = Math.max(-16, Math.min(16, (startY - e.clientY) * 0.14));
      } else {
        targetRy = (nx - 0.5) * 12;
        targetRx = (0.5 - ny) * 10;
      }
    }, { passive: true });

    let tFloat = 0;
    const animateCard = () => {
      requestAnimationFrame(animateCard);
      if (document.hidden) return;
      tFloat += 0.025;
      const idleRx = !hovered && !dragging ? Math.sin(tFloat) * 1.8 : 0;
      const idleRy = !hovered && !dragging ? Math.cos(tFloat * 0.8) * 2.4 : 0;
      curRx += (targetRx + idleRx - curRx) * 0.09;
      curRy += (targetRy + idleRy - curRy) * 0.09;
      const liftY = Math.sin(tFloat * 1.2) * 3;
      stageCard.style.transform = `translate3d(0, ${liftY.toFixed(2)}px, 14px) rotateX(${curRx.toFixed(2)}deg) rotateY(${curRy.toFixed(2)}deg)`;
    };
    requestAnimationFrame(animateCard);
  }

  // Full-Hero Moving 3D Harvest Objects (Three.js WebGL + Smooth Canvas 3D Fallback)
  const bgCanvas = document.getElementById('heroBg3d');

  function initThreeBackground() {
    if (!heroSection || !bgCanvas || typeof window.THREE === 'undefined') return false;
    const THREE = window.THREE;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: bgCanvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch (_) {
      return false;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(46, heroSection.clientWidth / Math.max(heroSection.clientHeight, 1), 0.1, 100);
    camera.position.set(0, 0, 9.5);

    const resize = () => {
      const w = heroSection.clientWidth;
      const h = Math.max(heroSection.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    resize();
    window.addEventListener('resize', resize);

    scene.add(new THREE.AmbientLight(0xffffff, 0.8));
    const l1 = new THREE.PointLight(ORCHARD_LIGHTS.lightA, 48, 28, 1.4);
    l1.position.set(-4, 3, 5);
    scene.add(l1);
    const l2 = new THREE.PointLight(ORCHARD_LIGHTS.lightB, 38, 28, 1.4);
    l2.position.set(5, -3, 5);
    scene.add(l2);

    const ringMat = new THREE.MeshStandardMaterial({
      color: ORCHARD_LIGHTS.ring,
      emissive: 0x3b2608,
      emissiveIntensity: 0.3,
      metalness: 0.82,
      roughness: 0.24,
      transparent: true,
      opacity: 0.52
    });
    const wireMat = new THREE.MeshBasicMaterial({
      color: ORCHARD_LIGHTS.leaf,
      wireframe: true,
      transparent: true,
      opacity: 0.28
    });

    const shapes = [];
    const specs = [
      { geo: new THREE.TorusGeometry(1.7, 0.035, 16, 80), mat: ringMat, pos: [-4.5, 1.8, -1.8], speed: [0.18, 0.24, 0.1] },
      { geo: new THREE.TorusGeometry(2.2, 0.025, 16, 92), mat: ringMat, pos: [4.3, -1.5, -2.5], speed: [-0.15, 0.2, -0.12] },
      { geo: new THREE.IcosahedronGeometry(0.95, 0), mat: wireMat, pos: [-3.3, -2.0, -1.2], speed: [0.22, -0.25, 0.15] }
    ];
    specs.forEach((sp, i) => {
      const m = new THREE.Mesh(sp.geo, sp.mat);
      m.position.set(...sp.pos);
      m.userData = { base: [...sp.pos], speed: sp.speed, phase: i * 1.4 };
      scene.add(m);
      shapes.push(m);
    });

    const orbColors = [0xeb842b, 0xf2b538, 0xc83e2d, 0x4ca86c];
    const orbGeo = new THREE.SphereGeometry(0.24, 18, 18);
    orbColors.forEach((col, i) => {
      const mat = new THREE.MeshStandardMaterial({ color: col, roughness: 0.28, metalness: 0.35, transparent: true, opacity: 0.85 });
      const m = new THREE.Mesh(orbGeo, mat);
      const pos = [i % 2 === 0 ? -1.4 - i * 0.8 : 1.2 + i * 0.9, i < 2 ? 2.2 : -2.1, -1.4];
      m.position.set(...pos);
      m.userData = { base: pos, speed: [0.25, 0.3, 0.15], phase: i * 1.7 };
      scene.add(m);
      shapes.push(m);
    });

    const pCount = 210;
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i += 1) {
      pPos[i * 3] = (Math.random() - 0.5) * 18;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({ color: ORCHARD_LIGHTS.particle, size: 0.068, transparent: true, opacity: 0.74 });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    const clock = new THREE.Clock();
    const animate = () => {
      requestAnimationFrame(animate);
      if (document.hidden) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;

      if (!prefersReducedMotion) {
        shapes.forEach((m) => {
          const { base, speed, phase } = m.userData;
          m.rotation.x += dt * speed[0];
          m.rotation.y += dt * speed[1];
          m.rotation.z += dt * speed[2];
          m.position.y = base[1] + Math.sin(t * 0.65 + phase) * 0.35;
          m.position.x = base[0] + Math.cos(t * 0.45 + phase) * 0.22;
        });
        particles.rotation.y += dt * 0.035;
        particles.position.y = Math.sin(t * 0.4) * 0.18;
      }

      camera.position.x += (globalNormX * 0.55 - camera.position.x) * 0.04;
      camera.position.y += (globalNormY * 0.35 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, -1);

      renderer.render(scene, camera);
    };
    animate();
    return true;
  }

  function initFallback3DBackground() {
    if (!heroSection || !bgCanvas) return;
    const ctx = bgCanvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      bgCanvas.width = heroSection.clientWidth * dpr;
      bgCanvas.height = Math.max(heroSection.clientHeight, 1) * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const orbs = Array.from({ length: 18 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      z: 0.4 + Math.random() * 0.9,
      r: 12 + (i % 4) * 14,
      vx: (Math.random() - 0.5) * 0.00045,
      vy: -0.00025 - Math.random() * 0.00035,
      type: i % 3
    }));

    let angle = 0;
    const draw = () => {
      requestAnimationFrame(draw);
      if (document.hidden) return;
      const w = heroSection.clientWidth;
      const h = Math.max(heroSection.clientHeight, 1);
      ctx.clearRect(0, 0, w, h);
      if (!prefersReducedMotion) angle += 0.008;

      [[w * 0.16, h * 0.28, 125], [w * 0.52, h * 0.78, 155]].forEach(([rx, ry, rad], idx) => {
        ctx.save();
        ctx.translate(rx + globalNormX * 18, ry + globalNormY * 14);
        ctx.rotate(angle * (idx === 0 ? 0.55 : -0.45));
        ctx.scale(1, 0.44 + Math.sin(angle + idx) * 0.15);
        ctx.strokeStyle = 'rgba(247, 202, 99, 0.24)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(0, 0, rad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      });

      orbs.forEach((o) => {
        if (!prefersReducedMotion) {
          o.x = (o.x + o.vx + 1) % 1;
          o.y = (o.y + o.vy + 1) % 1;
        }
        const px = o.x * w + globalNormX * 22 * o.z;
        const py = o.y * h + globalNormY * 16 * o.z;
        const grad = ctx.createRadialGradient(px, py, 1, px, py, o.r);
        if (o.type === 0) {
          grad.addColorStop(0, 'rgba(247, 202, 99, 0.36)');
          grad.addColorStop(1, 'rgba(247, 202, 99, 0)');
        } else {
          grad.addColorStop(0, 'rgba(86, 199, 124, 0.26)');
          grad.addColorStop(1, 'rgba(86, 199, 124, 0)');
        }
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, o.r, 0, Math.PI * 2);
        ctx.fill();
      });
    };
    draw();
  }

  window.addEventListener('DOMContentLoaded', () => {
    if (!initThreeBackground()) initFallback3DBackground();
  });
})();
