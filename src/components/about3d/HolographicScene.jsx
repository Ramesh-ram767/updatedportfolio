import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { MousePointer2, Smartphone } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { AVATAR_MODEL_URL, aboutMarkers } from '../../data/about';
import { loadAvatarModel } from './AvatarModel';
import { createHolographicPlatform } from './HolographicPlatform';
import { createSceneEffects } from './SceneEffects';
import { InfoMarker } from './InfoMarker';

function isWebGLAvailable() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export function HolographicScene({ activePanel, onSelectMarker }) {
  const containerRef = useRef(null);
  const canvasHostRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const rotationYRef = useRef(0);
  const isDraggingRef = useRef(false);
  const lastXRef = useRef(0);
  const inViewRef = useRef(false);
  const enteredRef = useRef(false);
  const activePanelRef = useRef(activePanel);

  const [entered, setEntered] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [modelStatus, setModelStatus] = useState('loading');
  const [loadProgress, setLoadProgress] = useState(0);
  const [isCompact, setIsCompact] = useState(
    () => (typeof window !== 'undefined' ? window.innerWidth < 1024 : false)
  );
  const [webglSupported] = useState(() => (typeof window !== 'undefined' ? isWebGLAvailable() : true));

  useEffect(() => {
    activePanelRef.current = activePanel;
  }, [activePanel]);

  useEffect(() => {
    const onResize = () => setIsCompact(window.innerWidth < 1024);
    onResize();
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const host = canvasHostRef.current;
    if (!container || !host || !webglSupported) return undefined;

    const initialW = container.clientWidth || window.innerWidth;
    const isMobileInit = initialW < 768;

    // Performance-tuned renderer: lighter pixel ratio & antialiasing on phones for zero-lag scroll
    const renderer = new THREE.WebGLRenderer({
      antialias: !isMobileInit,
      alpha: false,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobileInit ? 1.25 : 2));
    renderer.setClearColor(0x0b0b0d, 1);
    renderer.localClippingEnabled = true;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0b0b0d, 0.085);

    const camera = new THREE.PerspectiveCamera(
      36,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      50
    );
    camera.position.set(0, 1.48, 5.45);
    camera.lookAt(0, 1.28, 0);

    const ambient = new THREE.AmbientLight(0xe4e4e7, 0.85);
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.2);
    keyLight.position.set(3, 5, 4);
    const rimCyan = new THREE.DirectionalLight(0x3fe9ff, 1.6);
    rimCyan.position.set(-3, 2.8, -2.5);
    const rimBlue = new THREE.DirectionalLight(0x2583ff, 1.0);
    rimBlue.position.set(2.5, 2.0, -3);
    scene.add(ambient, keyLight, rimCyan, rimBlue);

    const platform = createHolographicPlatform();
    const effects = createSceneEffects(isMobileInit ? 48 : 105);
    const avatar = loadAvatarModel(AVATAR_MODEL_URL, {
      onLoaded: () => {
        setLoadProgress(100);
        setModelStatus('ready');
      },
      onProgress: (pct) => setLoadProgress(pct),
      onMissing: () => setModelStatus('missing'),
    });

    scene.add(platform.group);
    scene.add(effects.group);
    scene.add(avatar.group);

    // Responsive camera distances so BOTH full avatar AND MANIKALA RAMESH plate stay clearly visible
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;

      if (w < 460) {
        camera.position.set(0, 1.42, 6.25);
        camera.lookAt(0, 1.25, 0);
      } else if (w < 768) {
        camera.position.set(0, 1.44, 5.95);
        camera.lookAt(0, 1.26, 0);
      } else if (w < 1024) {
        camera.position.set(0, 1.46, 5.7);
        camera.lookAt(0, 1.27, 0);
      } else {
        camera.position.set(0, 1.48, 5.45);
        camera.lookAt(0, 1.28, 0);
      }

      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, w < 768 ? 1.25 : 2));
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        inViewRef.current = Boolean(entry?.isIntersecting);
        if (entry?.isIntersecting && !enteredRef.current) {
          enteredRef.current = true;
          setEntered(true);
        }
      },
      { threshold: 0.14 }
    );
    observer.observe(container);

    const clock = new THREE.Clock();
    let frameId;
    let entranceStart = null;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      if (!inViewRef.current) return;

      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;

      if (enteredRef.current && entranceStart === null) {
        entranceStart = elapsed;
      }

      const sinceEnter = entranceStart === null ? 0 : elapsed - entranceStart;
      const platformProgress = prefersReducedMotion ? 1 : Math.min(sinceEnter / 1.1, 1);

      // Manual horizontal 360° Y-axis rotation ONLY (zero auto-rotation)
      avatar.group.rotation.y = rotationYRef.current;

      platform.update(platformProgress, elapsed, prefersReducedMotion);
      effects.update(platformProgress, delta, prefersReducedMotion);
      avatar.update(platformProgress, elapsed, prefersReducedMotion);

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      platform.dispose();
      effects.dispose();
      avatar.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [webglSupported, prefersReducedMotion]);

  const startDrag = (clientX) => {
    if (activePanelRef.current) return;
    isDraggingRef.current = true;
    lastXRef.current = clientX;
    setHasInteracted(true);
  };

  const moveDrag = (clientX) => {
    if (!isDraggingRef.current || activePanelRef.current) return;
    const deltaX = clientX - lastXRef.current;
    lastXRef.current = clientX;
    rotationYRef.current += deltaX * 0.011;
  };

  const endDrag = () => {
    isDraggingRef.current = false;
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={(e) => {
        if (e.target.closest('button, a')) return;
        e.currentTarget.setPointerCapture?.(e.pointerId);
        startDrag(e.clientX);
      }}
      onPointerMove={(e) => moveDrag(e.clientX)}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onPointerLeave={endDrag}
      style={{ touchAction: 'pan-y' }}
      className={`relative min-h-[430px] w-full overflow-hidden rounded-3xl border border-white/10 bg-[#0b0b0d] sm:min-h-[520px] md:min-h-[560px] lg:min-h-[640px] lg:rounded-[2rem] ${
        activePanel ? 'cursor-default' : 'cursor-grab active:cursor-grabbing'
      }`}
    >
      {/* Fixed obsidian ambient backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 55% 48% at 50% 42%, rgba(63, 233, 255, 0.12), transparent 72%), radial-gradient(ellipse 40% 35% at 50% 86%, rgba(37, 131, 255, 0.16), transparent 70%)',
        }}
      />

      {webglSupported ? (
        <div ref={canvasHostRef} className="absolute inset-0 z-0" />
      ) : (
        <div className="absolute inset-0 z-0 flex items-center justify-center p-6 text-center text-zinc-400">
          <p className="max-w-sm text-xs sm:text-sm">
            WebGL is unavailable on this device. Tap the three markers to explore Basic Information, Future Vision, and My Journey.
          </p>
        </div>
      )}

      {/* Loading progress indicator */}
      {modelStatus === 'loading' ? (
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 w-44 -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[#3fe9ff]/30 bg-[#0b1014]/85 px-4 py-3 text-center backdrop-blur-md sm:w-56 sm:px-5 sm:py-4">
          <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#3fe9ff] sm:text-[10px]">
            Loading 3D Avatar
          </p>
          <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-[#3fe9ff] transition-all duration-150"
              style={{ width: `${Math.max(loadProgress, 8)}%` }}
            />
          </div>
          <p className="mt-1.5 text-[11px] tabular-nums text-zinc-300 sm:text-xs">
            {loadProgress > 0 ? `${loadProgress}%` : 'Initializing…'}
          </p>
        </div>
      ) : null}

      {/* Missing GLB fallback */}
      {modelStatus === 'missing' ? (
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 w-[80%] max-w-xs -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[#3fe9ff]/35 bg-[#0b1014]/82 px-4 py-3.5 text-center backdrop-blur-md">
          <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#3fe9ff] sm:text-[10px]">
            3D Avatar GLB Pending
          </p>
          <p className="mt-1.5 text-[11px] leading-relaxed text-zinc-300 sm:text-xs">
            Place your GLB at <code className="text-white">public/models/manikala-ramesh-avatar.glb</code>.
          </p>
        </div>
      ) : null}

      {/* Glowing multi-colored animated straight SVG connector lines — visible on ALL screens */}
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className={`pointer-events-none absolute inset-0 z-10 h-full w-full transition-opacity duration-700 ${
          entered ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <defs>
          {aboutMarkers.map((m) => {
            const start = isCompact ? m.mobileLineStart : m.lineStart;
            const end = isCompact ? m.mobileAnchorPoint : m.anchorPoint;
            return (
              <linearGradient
                key={m.id}
                id={`marker-line-grad-${m.id}`}
                x1={`${start.x}%`}
                y1={`${start.y}%`}
                x2={`${end.x}%`}
                y2={`${end.y}%`}
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor={m.color} stopOpacity="0.95" />
                <stop offset="100%" stopColor={m.colorEnd} stopOpacity="0.9" />
              </linearGradient>
            );
          })}
        </defs>

        {aboutMarkers.map((m) => {
          const isActive = activePanel === m.id;
          const start = isCompact ? m.mobileLineStart : m.lineStart;
          const end = isCompact ? m.mobileAnchorPoint : m.anchorPoint;
          return (
            <g key={m.id}>
              <line
                x1={start.x}
                y1={start.y}
                x2={end.x}
                y2={end.y}
                stroke={m.color}
                strokeOpacity={isActive ? 0.6 : 0.28}
                strokeWidth={isActive ? 0.6 : isCompact ? 0.45 : 0.36}
                strokeLinecap="round"
              />
              <line
                x1={start.x}
                y1={start.y}
                x2={end.x}
                y2={end.y}
                stroke={`url(#marker-line-grad-${m.id})`}
                strokeWidth={isActive ? 0.38 : isCompact ? 0.3 : 0.22}
                strokeDasharray="1.8 1.4"
                strokeLinecap="round"
                className="holo-connector-line"
              />
              <circle
                cx={end.x}
                cy={end.y}
                r={isActive ? 1.2 : isCompact ? 1.0 : 0.8}
                fill="none"
                stroke={m.color}
                strokeOpacity="0.7"
                strokeWidth="0.2"
                className="holo-anchor-pulse"
              />
              <circle cx={end.x} cy={end.y} r={isCompact ? 0.58 : 0.46} fill={m.color} />
            </g>
          );
        })}
      </svg>

      {/* Interactive Pointer Markers (compact pills on Android/tablet, full pills on desktop) */}
      {aboutMarkers.map((marker) => (
        <InfoMarker
          key={marker.id}
          marker={marker}
          isActive={activePanel === marker.id}
          onSelect={onSelectMarker}
          visible={entered}
          prefersReducedMotion={prefersReducedMotion}
          isCompact={isCompact}
        />
      ))}

      {/* Rotation Instruction Hint */}
      <div
        className={`pointer-events-none absolute left-1/2 top-3 z-20 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-3 py-1 text-[8.5px] font-semibold uppercase tracking-[0.16em] text-zinc-200 backdrop-blur-md transition-opacity duration-500 sm:top-5 sm:gap-2 sm:px-4 sm:py-1.5 sm:text-[10px] sm:tracking-[0.2em] ${
          hasInteracted ? 'opacity-30' : 'opacity-90'
        }`}
      >
        <MousePointer2 className="hidden h-3.5 w-3.5 text-[#3fe9ff] sm:block" aria-hidden="true" />
        <Smartphone className="h-3 w-3 text-[#3fe9ff] sm:hidden" aria-hidden="true" />
        <span className="whitespace-nowrap">DRAG TO ROTATE 360°</span>
      </div>
    </div>
  );
}
