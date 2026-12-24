import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

interface Props {
  photo: string;
  onFail: () => void;
}

/* ---------- helpers ---------- */
function drawRoundedPath(g: CanvasRenderingContext2D, w: number, h: number, r: number) {
  g.beginPath();
  g.moveTo(r, 0);
  g.lineTo(w - r, 0);
  g.quadraticCurveTo(w, 0, w, r);
  g.lineTo(w, h - r);
  g.quadraticCurveTo(w, h, w - r, h);
  g.lineTo(r, h);
  g.quadraticCurveTo(0, h, 0, h - r);
  g.lineTo(0, r);
  g.quadraticCurveTo(0, 0, r, 0);
  g.closePath();
}

function roundedAlpha(w: number, h: number, r: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  g.fillStyle = "#000";
  g.fillRect(0, 0, w, h);
  g.fillStyle = "#fff";
  drawRoundedPath(g, w, h, r);
  g.fill();
  const tex = new THREE.CanvasTexture(c);
  return tex;
}

function glowTexture(inner: string, outer: string) {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grad.addColorStop(0, inner);
  grad.addColorStop(1, outer);
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
}

function mangoGeometry() {
  const geo = new THREE.SphereGeometry(0.5, 40, 32);
  geo.scale(1, 1.18, 0.86);
  const pos = geo.attributes.position;
  const colors: number[] = [];
  const a = new THREE.Color("#ffd04a");
  const b = new THREE.Color("#ec5b32");
  const c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    // slight kidney shape
    pos.setX(i, x + 0.08 * Math.sin((y + 0.6) * 2.2));
    const m = THREE.MathUtils.clamp((x + 0.35) / 0.9 + y * 0.2, 0, 1);
    c.copy(a).lerp(b, m * m);
    colors.push(c.r, c.g, c.b);
  }
  geo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  return geo;
}

function dropGeometry() {
  const pts: THREE.Vector2[] = [];
  const N = 28;
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    const y = u * 1.3 - 0.5;
    const r = 0.42 * Math.sqrt(Math.sin(Math.PI * Math.pow(u, 0.75))) * Math.pow(1 - u, 0.55);
    pts.push(new THREE.Vector2(Math.max(r, 0.0001), y));
  }
  return new THREE.LatheGeometry(pts, 32);
}

function chilliGeometry() {
  const pts: THREE.Vector2[] = [];
  const N = 22;
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    const r = 0.13 * Math.pow(1 - u, 0.75) * (1 + 0.12 * Math.sin(u * 6));
    pts.push(new THREE.Vector2(Math.max(r, 0.0001), 0.5 - u * 1.0));
  }
  const geo = new THREE.LatheGeometry(pts, 24);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i);
    const bend = Math.pow((0.5 - y) / 1.0, 2) * 0.35;
    p.setX(i, p.getX(i) + bend);
  }
  geo.computeVertexNormals();
  return geo;
}

function turmericGeometry() {
  const geo = new THREE.CapsuleGeometry(0.13, 0.5, 8, 16);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const y = p.getY(i);
    const z = p.getZ(i);
    const n = 1 + 0.12 * Math.sin(y * 14) * Math.cos(x * 20 + z * 12);
    p.setXYZ(i, x * n + y * 0.08, y, z * n);
  }
  geo.computeVertexNormals();
  return geo;
}

interface Orbiter {
  obj: THREE.Object3D;
  r: number;
  speed: number;
  phase: number;
  amp: number;
  tilt: number;
  spin: THREE.Vector3;
  baseScale: number;
}

export default function HeroScene({ photo, onFail }: Props) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      onFail();
      return;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setClearColor(0x000000, 0);
    const canvas = renderer.domElement;
    canvas.style.cssText = "width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab;";
    mount.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 50);
    camera.position.set(0, 0, 10.5);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    scene.add(new THREE.AmbientLight(0xfff1d0, 0.5));
    const key = new THREE.DirectionalLight(0xffe2a8, 2.2);
    key.position.set(4, 5, 6);
    scene.add(key);
    const rim = new THREE.PointLight(0xffa63d, 40, 18);
    rim.position.set(-4, -1, 3);
    scene.add(rim);
    const green = new THREE.PointLight(0x7fcf5a, 22, 16);
    green.position.set(4, -3, 2);
    scene.add(green);

    /* ---------- hero card (photo plane in true 3D) ---------- */
    const cardGroup = new THREE.Group();
    scene.add(cardGroup);

    const CW = 2.7;
    const CH = 3.3;
    const alpha = roundedAlpha(256, 312, 34);
    const frameAlpha = roundedAlpha(256, 312, 40);
    const loader = new THREE.TextureLoader();
    const photoMat = new THREE.MeshBasicMaterial({ transparent: true, alphaMap: alpha, color: 0xffffff });
    loader.load(photo, (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 8;
      const ia = tex.image.width / tex.image.height;
      const ca = CW / CH;
      if (ia > ca) {
        tex.repeat.set(ca / ia, 1);
        tex.offset.set((1 - ca / ia) / 2, 0);
      } else {
        tex.repeat.set(1, ia / ca);
        tex.offset.set(0, (1 - ia / ca) / 2);
      }
      photoMat.map = tex;
      photoMat.needsUpdate = true;
    });
    const photoMesh = new THREE.Mesh(new THREE.PlaneGeometry(CW, CH), photoMat);
    photoMesh.position.z = 0.05;
    cardGroup.add(photoMesh);

    const frameMat = new THREE.MeshStandardMaterial({
      color: 0xf4a81d,
      metalness: 0.95,
      roughness: 0.22,
      alphaMap: frameAlpha,
      transparent: true,
      envMapIntensity: 1.6,
    });
    const frame = new THREE.Mesh(new THREE.PlaneGeometry(CW + 0.2, CH + 0.2), frameMat);
    frame.position.z = 0;
    cardGroup.add(frame);

    const backMat = new THREE.MeshStandardMaterial({
      color: 0x12301f,
      roughness: 0.6,
      alphaMap: frameAlpha,
      transparent: true,
      side: THREE.BackSide,
    });
    const back = new THREE.Mesh(new THREE.PlaneGeometry(CW + 0.2, CH + 0.2), backMat);
    back.position.z = -0.02;
    cardGroup.add(back);

    // soft honey glow behind the card
    const glowMap = glowTexture("rgba(255,190,60,0.75)", "rgba(255,190,60,0)");
    const glowMat = new THREE.SpriteMaterial({
      map: glowMap,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      transparent: true,
    });
    const glow = new THREE.Sprite(glowMat);
    glow.scale.set(9.5, 9.5, 1);
    glow.position.z = -1.5;
    scene.add(glow);

    /* ---------- orbiting harvest ---------- */
    const orbit = new THREE.Group();
    scene.add(orbit);
    const orbiters: Orbiter[] = [];

    const mangoGeo = mangoGeometry();
    const mangoMat = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.35, clearcoat: 0.8, clearcoatRoughness: 0.25 });
    const leafGeo = new THREE.SphereGeometry(0.16, 16, 12);
    leafGeo.scale(1, 0.18, 0.55);
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x3f8a2c, roughness: 0.5 });

    const honeyMat = new THREE.MeshPhysicalMaterial({
      color: 0xffb000,
      emissive: 0xb35e00,
      emissiveIntensity: 0.45,
      roughness: 0.12,
      metalness: 0.15,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
      envMapIntensity: 1.4,
    });
    const hexGeo = new THREE.CylinderGeometry(0.34, 0.34, 0.14, 6);
    hexGeo.rotateX(Math.PI / 2);
    const hexMat = new THREE.MeshPhysicalMaterial({
      color: 0xffc233,
      metalness: 0.55,
      roughness: 0.28,
      emissive: 0x7a4300,
      emissiveIntensity: 0.4,
      clearcoat: 0.6,
    });
    const dropGeo = dropGeometry();
    const chilliGeo = chilliGeometry();
    const chilliMat = new THREE.MeshPhysicalMaterial({ color: 0xc8261a, roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.1 });
    const stemGeo = new THREE.CylinderGeometry(0.035, 0.05, 0.16, 10);
    const capGeo = new THREE.SphereGeometry(0.075, 12, 10);
    capGeo.scale(1.3, 0.55, 1.3);
    const turGeo = turmericGeometry();
    const turMat = new THREE.MeshStandardMaterial({ color: 0xe48a00, roughness: 0.75, metalness: 0.05 });

    const add = (obj: THREE.Object3D, r: number, speed: number, phase: number, amp: number, tilt: number, baseScale = 1) => {
      obj.scale.setScalar(baseScale);
      orbit.add(obj);
      orbiters.push({
        obj,
        r,
        speed,
        phase,
        amp,
        tilt,
        spin: new THREE.Vector3((Math.random() - 0.5) * 1.2, (Math.random() - 0.5) * 1.6, (Math.random() - 0.5) * 1.0),
        baseScale,
      });
    };

    // mangoes
    for (let i = 0; i < 3; i++) {
      const g = new THREE.Group();
      g.add(new THREE.Mesh(mangoGeo, mangoMat));
      const leaf = new THREE.Mesh(leafGeo, leafMat);
      leaf.position.set(0.08, 0.64, 0);
      leaf.rotation.z = 0.5;
      g.add(leaf);
      add(g, 3.0 + i * 0.12, 0.28 + i * 0.03, (i / 3) * Math.PI * 2 + 0.4, 0.5, 0.18, 0.92);
    }
    // honeycomb hexes
    for (let i = 0; i < 7; i++) {
      const m = new THREE.Mesh(hexGeo, hexMat);
      add(m, 2.5 + (i % 3) * 0.55, 0.22 + (i % 4) * 0.035, (i / 7) * Math.PI * 2, 0.7, -0.25, 0.65 + (i % 3) * 0.18);
    }
    // honey drops
    for (let i = 0; i < 5; i++) {
      const m = new THREE.Mesh(dropGeo, honeyMat);
      add(m, 2.7 + (i % 2) * 0.6, 0.34 + i * 0.02, (i / 5) * Math.PI * 2 + 0.7, 0.9, 0.35, 0.5 + (i % 3) * 0.12);
    }
    // chillies
    for (let i = 0; i < 3; i++) {
      const g = new THREE.Group();
      g.add(new THREE.Mesh(chilliGeo, chilliMat));
      const stem = new THREE.Mesh(stemGeo, leafMat);
      stem.position.set(0, 0.57, 0);
      g.add(stem);
      const cap = new THREE.Mesh(capGeo, leafMat);
      cap.position.set(0, 0.5, 0);
      g.add(cap);
      add(g, 3.2 + i * 0.1, 0.3 + i * 0.02, (i / 3) * Math.PI * 2 + 2.1, 0.8, -0.3, 1.05);
    }
    // turmeric roots
    for (let i = 0; i < 3; i++) {
      const g = new THREE.Group();
      g.add(new THREE.Mesh(turGeo, turMat));
      const nub = new THREE.Mesh(turGeo, turMat);
      nub.scale.setScalar(0.5);
      nub.position.set(0.12, 0.1, 0.05);
      nub.rotation.z = 0.9;
      g.add(nub);
      add(g, 2.9 + i * 0.15, 0.26 + i * 0.02, (i / 3) * Math.PI * 2 + 1.3, 0.6, 0.12, 0.95);
    }

    // pollen
    const PN = 260;
    const pPos = new Float32Array(PN * 3);
    const pSeed: number[] = [];
    for (let i = 0; i < PN; i++) {
      const rr = 1.8 + Math.random() * 3.4;
      const th = Math.random() * Math.PI * 2;
      pPos[i * 3] = Math.cos(th) * rr;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 6.5;
      pPos[i * 3 + 2] = Math.sin(th) * rr * 0.8;
      pSeed.push(Math.random() * 10);
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({
      size: 0.075,
      map: glowTexture("rgba(255,236,170,1)", "rgba(255,200,80,0)"),
      color: 0xffd77a,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.9,
    });
    const pollen = new THREE.Points(pGeo, pMat);
    orbit.add(pollen);

    /* ---------- interaction ---------- */
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let dragging = false;
    let lastX = 0;
    let downX = 0;
    let downY = 0;
    let velocity = 0;
    let dragTiltX = 0;
    let dragTiltY = 0;
    let pulse = 0;
    const baseSpin = reduced ? 0 : 0.0016;
    let extraSpin = 0;

    const onMove = (e: PointerEvent) => {
      const r = mount.getBoundingClientRect();
      pointer.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      pointer.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      if (dragging) {
        const dx = e.clientX - lastX;
        lastX = e.clientX;
        extraSpin += dx * 0.0045;
        velocity = dx * 0.0045;
        dragTiltY = THREE.MathUtils.clamp(dragTiltY + dx * 0.004, -0.7, 0.7);
      }
    };
    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = downX = e.clientX;
      downY = e.clientY;
      canvas.style.cursor = "grabbing";
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
    };
    const onUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      canvas.style.cursor = "grab";
      if (Math.abs(e.clientX - downX) < 6 && Math.abs(e.clientY - downY) < 6) {
        // tap: spin burst + card pulse
        velocity = 0.06;
        pulse = 1;
      }
    };
    const onLeave = () => {
      pointer.tx = 0;
      pointer.ty = 0;
    };
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);
    canvas.addEventListener("pointerleave", onLeave);

    /* ---------- sizing & loop ---------- */
    const resize = () => {
      const w = mount.clientWidth || 1;
      const h = mount.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // keep the full orbit visible on narrow stages
      camera.position.z = camera.aspect < 0.9 ? 10.5 / Math.max(camera.aspect, 0.62) * 0.86 : 10.5;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    let visible = true;
    const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting), { threshold: 0 });
    io.observe(mount);

    let last = performance.now();
    let elapsed = 0;
    let raf = 0;
    const tmp = new THREE.Vector3();

    const tick = () => {
      raf = requestAnimationFrame(tick);
      const now = performance.now();
      const frame = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!visible) return;
      const dt = frame;
      elapsed += dt;
      const t = elapsed;

      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      // spin with inertia
      velocity *= 0.95;
      extraSpin *= 0.9;
      orbit.rotation.y += baseSpin + velocity * 0.6 + extraSpin * 0.12;
      orbit.rotation.x = THREE.MathUtils.lerp(orbit.rotation.x, pointer.y * 0.18, 0.05);

      // orbiters
      for (const o of orbiters) {
        const a = o.phase + t * o.speed * (reduced ? 0 : 1);
        o.obj.position.set(Math.cos(a) * o.r, Math.sin(a * 1.7 + o.phase) * o.amp, Math.sin(a) * o.r * 0.85);
        // gentle inclination of the orbital plane
        tmp.copy(o.obj.position);
        o.obj.position.y += tmp.z * o.tilt;
        if (!reduced) {
          o.obj.rotation.x += o.spin.x * dt;
          o.obj.rotation.y += o.spin.y * dt;
          o.obj.rotation.z += o.spin.z * dt;
        }
        // objects passing in front of the camera appear slightly bigger via perspective already
      }

      // pollen drift
      const pa = pGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < PN; i++) {
        let y = pa.getY(i) + dt * (0.12 + (pSeed[i] % 1) * 0.2);
        if (y > 3.4) y = -3.4;
        pa.setY(i, y);
        pa.setX(i, pa.getX(i) + Math.sin(t * 0.6 + pSeed[i]) * 0.0016);
      }
      pa.needsUpdate = true;

      // card follows pointer in 3D, plus drag tilt
      dragTiltY *= 0.96;
      dragTiltX *= 0.96;
      pulse *= 0.92;
      cardGroup.rotation.y = THREE.MathUtils.lerp(cardGroup.rotation.y, pointer.x * 0.42 + dragTiltY, 0.07);
      cardGroup.rotation.x = THREE.MathUtils.lerp(cardGroup.rotation.x, -pointer.y * 0.28 + dragTiltX, 0.07);
      cardGroup.position.y = Math.sin(t * 0.9) * 0.1;
      cardGroup.scale.setScalar(1 + pulse * 0.07);

      glow.material.opacity = 0.8 + Math.sin(t * 1.3) * 0.15 + pulse * 0.3;
      camera.position.x += (pointer.x * 0.7 - camera.position.x) * 0.04;
      camera.position.y += (-pointer.y * 0.45 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      canvas.removeEventListener("pointerleave", onLeave);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.geometry) m.geometry.dispose();
      });
      [mangoMat, leafMat, honeyMat, hexMat, chilliMat, turMat, photoMat, frameMat, backMat, glowMat, pMat].forEach((m) => m.dispose());
      [alpha, frameAlpha, glowMap, pMat.map, photoMat.map].forEach((t) => t?.dispose());
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (canvas.parentElement === mount) mount.removeChild(canvas);
    };
  }, [photo, onFail]);

  return <div ref={mountRef} className="absolute inset-0" />;
}
