import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const GOLD = 0xd4b06a;
const GOLD_LIGHT = 0xf3e2b6;

/** Builds a façade texture: 11 storeys of windows, a share of them warmly lit. */
function createFacadeTexture(seed) {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#17140f';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  let s = seed * 9301 + 49297;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  const floors = 11;
  const cols = 4;
  const fh = canvas.height / floors;
  const cw = canvas.width / cols;
  for (let f = 0; f < floors; f += 1) {
    // slab line
    ctx.fillStyle = '#2b251b';
    ctx.fillRect(0, f * fh, canvas.width, 2);
    for (let c = 0; c < cols; c += 1) {
      const lit = rand() > 0.42;
      const warm = 180 + Math.floor(rand() * 60);
      ctx.fillStyle = lit ? `rgb(${warm + 30}, ${warm - 10}, ${Math.floor(warm * 0.55)})` : '#0d0c0a';
      ctx.fillRect(c * cw + 5, f * fh + 6, cw - 10, fh - 10);
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

/**
 * HeroScene3D — real-time, stylised night model of the ARTEFINO masterplan:
 * nine 11-storey towers (Blocks A–I) on the 43,200 sq. ft. podium, glowing windows,
 * gold architectural edges, drifting light particles, mouse parallax and scroll-driven camera.
 * Pauses when off-screen or the tab is hidden, and renders a single still frame for
 * visitors who prefer reduced motion.
 */
export default function HeroScene3D({ className = '' }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const isSmall = window.innerWidth < 768;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: !isSmall, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return undefined; // WebGL unavailable: the CSS gradient behind stays visible
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSmall ? 1.25 : 1.6));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.setAttribute('aria-hidden', 'true');

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0c0b09, 0.0105);

    const camera = new THREE.PerspectiveCamera(isSmall ? 52 : 38, 1, 0.1, 500);

    // Lighting
    scene.add(new THREE.HemisphereLight(0x5c4a32, 0x050403, 0.9));
    const key = new THREE.DirectionalLight(0xffd7a0, 1.6);
    key.position.set(-40, 60, 30);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x6f86b8, 0.55);
    rim.position.set(50, 20, -60);
    scene.add(rim);
    const glow = new THREE.PointLight(GOLD, 220, 90, 1.6);
    glow.position.set(0, 6, 18);
    scene.add(glow);

    const disposables = [];
    const track = (obj) => {
      disposables.push(obj);
      return obj;
    };

    // Ground grid
    const grid = new THREE.GridHelper(400, 100, GOLD, GOLD);
    grid.material.transparent = true;
    grid.material.opacity = 0.09;
    track(grid.geometry);
    track(grid.material);
    scene.add(grid);

    const ground = new THREE.Mesh(
      track(new THREE.PlaneGeometry(400, 400)),
      track(new THREE.MeshStandardMaterial({ color: 0x0b0a08, roughness: 0.95 })),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.02;
    scene.add(ground);

    const edgeMat = track(new THREE.LineBasicMaterial({ color: GOLD, transparent: true, opacity: 0.55 }));

    // Podium (first-floor amenity deck)
    const podiumGeo = track(new THREE.BoxGeometry(74, 2.2, 34));
    const podium = new THREE.Mesh(
      podiumGeo,
      track(new THREE.MeshStandardMaterial({ color: 0x1b1712, roughness: 0.7, metalness: 0.15 })),
    );
    podium.position.y = 1.1;
    scene.add(podium);
    const podiumEdges = new THREE.LineSegments(track(new THREE.EdgesGeometry(podiumGeo)), edgeMat);
    podiumEdges.position.copy(podium.position);
    scene.add(podiumEdges);

    // Podium pool + lawn accents
    const pool = new THREE.Mesh(
      track(new THREE.BoxGeometry(14, 0.15, 5)),
      track(new THREE.MeshStandardMaterial({ color: 0x2c6f86, emissive: 0x1d5468, emissiveIntensity: 0.9, roughness: 0.2 })),
    );
    pool.position.set(0, 2.28, 3);
    scene.add(pool);

    // Nine towers: Blocks A–I in two staggered rows
    const towerGroup = new THREE.Group();
    const positions = [
      [-30, -8], [-15, -8], [0, -8], [15, -8], [30, -8],
      [-22.5, 9], [-7.5, 9], [7.5, 9], [22.5, 9],
    ];
    const towerGeo = track(new THREE.BoxGeometry(7, 24, 6.5));
    const towerEdgeGeo = track(new THREE.EdgesGeometry(towerGeo));
    const crownGeo = track(new THREE.BoxGeometry(7.4, 0.5, 6.9));
    const crownMat = track(new THREE.MeshStandardMaterial({ color: GOLD, emissive: GOLD, emissiveIntensity: 0.6, metalness: 0.8, roughness: 0.3 }));
    positions.forEach(([x, z], idx) => {
      const tex = track(createFacadeTexture(idx + 3));
      const mat = track(
        new THREE.MeshStandardMaterial({
          map: tex,
          emissiveMap: tex,
          emissive: 0xffc070,
          emissiveIntensity: 0.85,
          roughness: 0.55,
          metalness: 0.25,
        }),
      );
      const tower = new THREE.Mesh(towerGeo, mat);
      tower.position.set(x, 2.2 + 12, z);
      towerGroup.add(tower);
      const edges = new THREE.LineSegments(towerEdgeGeo, edgeMat);
      edges.position.copy(tower.position);
      towerGroup.add(edges);
      const crown = new THREE.Mesh(crownGeo, crownMat);
      crown.position.set(x, 2.2 + 24.25, z);
      towerGroup.add(crown);
    });
    scene.add(towerGroup);

    // Drifting gold light particles
    const particleCount = isSmall ? 260 : 650;
    const pGeo = track(new THREE.BufferGeometry());
    const pPos = new Float32Array(particleCount * 3);
    const pSpeed = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i += 1) {
      pPos[i * 3] = (Math.random() - 0.5) * 160;
      pPos[i * 3 + 1] = Math.random() * 60;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 120;
      pSpeed[i] = 0.01 + Math.random() * 0.035;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const particles = new THREE.Points(
      pGeo,
      track(
        new THREE.PointsMaterial({
          color: GOLD_LIGHT,
          size: isSmall ? 0.35 : 0.28,
          transparent: true,
          opacity: 0.75,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }),
      ),
    );
    scene.add(particles);

    // Interaction state
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let scrollProgress = 0;
    let angle = 0.55;

    const onPointerMove = (event) => {
      pointer.tx = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (event.clientY / window.innerHeight) * 2 - 1;
    };
    const onScroll = () => {
      const rect = container.getBoundingClientRect();
      scrollProgress = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height)));
    };

    const resize = () => {
      const { clientWidth, clientHeight } = container;
      if (!clientWidth || !clientHeight) return;
      renderer.setSize(clientWidth, clientHeight, false);
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();
    };
    const resizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    resizeObserver?.observe(container);
    resize();

    const clock = new THREE.Clock();
    const radius = isSmall ? 120 : 118;

    const renderFrame = () => {
      const t = clock.getElapsedTime();
      if (!reduceMotion) angle += 0.0009;
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;

      const a = angle + pointer.x * 0.18;
      const height = 30 + scrollProgress * 26 - pointer.y * 6;
      const r = radius + scrollProgress * 30;
      camera.position.set(Math.sin(a) * r, height, Math.cos(a) * r);
      camera.lookAt(isSmall ? 0 : -14, 14 + scrollProgress * 4, 0);

      glow.position.x = Math.sin(t * 0.4) * 26;
      glow.intensity = 200 + Math.sin(t * 1.3) * 40;

      if (!reduceMotion) {
        const arr = pGeo.attributes.position.array;
        for (let i = 0; i < particleCount; i += 1) {
          arr[i * 3 + 1] += pSpeed[i];
          if (arr[i * 3 + 1] > 60) arr[i * 3 + 1] = 0;
        }
        pGeo.attributes.position.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };

    let frameId = 0;
    let running = false;
    const loop = () => {
      renderFrame();
      frameId = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running || reduceMotion) return;
      running = true;
      clock.start();
      frameId = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(frameId);
    };

    const visibility = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting && document.visibilityState === 'visible') start();
      else stop();
    });
    visibility.observe(container);
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') stop();
      else if (container.getBoundingClientRect().bottom > 0) start();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    renderFrame();

    return () => {
      stop();
      visibility.disconnect();
      resizeObserver?.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
      disposables.forEach((item) => item.dispose?.());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={containerRef} className={`absolute inset-0 ${className}`} />;
}
