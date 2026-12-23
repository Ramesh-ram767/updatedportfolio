import * as THREE from 'three';

/**
 * Builds the multi-layered glowing circular holographic platform,
 * floor grid extending into obsidian depth, upward light rays,
 * and identity base plate reading "MANIKALA RAMESH".
 */
export function createHolographicPlatform() {
  const group = new THREE.Group();
  const disposables = [];

  // Digital grid floor extending into the background
  const grid = new THREE.GridHelper(18, 36, 0x3fe9ff, 0x1d2d35);
  grid.position.y = -0.02;
  if (Array.isArray(grid.material)) {
    grid.material.forEach((m, i) => {
      m.transparent = true;
      m.opacity = i === 0 ? 0.24 : 0.16;
    });
  } else {
    grid.material.transparent = true;
    grid.material.opacity = 0.2;
  }
  group.add(grid);

  // Solid dark obsidian base disc
  const baseGeo = new THREE.CylinderGeometry(1.45, 1.65, 0.1, 64);
  const baseMat = new THREE.MeshStandardMaterial({
    color: 0x101014,
    metalness: 0.75,
    roughness: 0.3,
  });
  const base = new THREE.Mesh(baseGeo, baseMat);
  base.position.y = 0.03;
  group.add(base);
  disposables.push(baseGeo, baseMat);

  // Inner reflective pedestal disc
  const innerGeo = new THREE.CircleGeometry(1.22, 64);
  const innerMat = new THREE.MeshBasicMaterial({
    color: 0x0b1f26,
    transparent: true,
    opacity: 0.72,
  });
  const innerDisc = new THREE.Mesh(innerGeo, innerMat);
  innerDisc.rotation.x = -Math.PI / 2;
  innerDisc.position.y = 0.082;
  group.add(innerDisc);
  disposables.push(innerGeo, innerMat);

  // Layered glowing cyan rings
  const ringConfigs = [
    { inner: 1.44, outer: 1.5, y: 0.086, color: 0x3fe9ff, opacity: 0.92 },
    { inner: 1.18, outer: 1.22, y: 0.085, color: 0x00c8ff, opacity: 0.68 },
    { inner: 0.85, outer: 0.875, y: 0.084, color: 0x3fe9ff, opacity: 0.42 },
    { inner: 1.72, outer: 1.745, y: 0.015, color: 0x2583ff, opacity: 0.38 },
  ];

  const rings = ringConfigs.map((cfg) => {
    const geo = new THREE.RingGeometry(cfg.inner, cfg.outer, 80);
    const mat = new THREE.MeshBasicMaterial({
      color: cfg.color,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.y = cfg.y;
    mesh.userData.targetOpacity = cfg.opacity;
    group.add(mesh);
    disposables.push(geo, mat);
    return mesh;
  });

  // Upward holographic projection cone
  const beamGeo = new THREE.CylinderGeometry(1.15, 1.38, 2.75, 48, 1, true);
  const beamMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uColor: { value: new THREE.Color(0x3fe9ff) },
      uIntensity: { value: 0 },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uIntensity;
      varying vec2 vUv;
      void main() {
        float fade = pow(1.0 - vUv.y, 2.1);
        float scan = 0.85 + 0.15 * sin(vUv.y * 80.0);
        gl_FragColor = vec4(uColor, fade * 0.16 * uIntensity * scan);
      }
    `,
  });
  const beam = new THREE.Mesh(beamGeo, beamMat);
  beam.position.y = 1.46;
  group.add(beam);
  disposables.push(beamGeo, beamMat);

  // Canvas-textured identity plate on the front rim: "MANIKALA RAMESH"
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'rgba(10, 16, 22, 0.82)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = 'rgba(63, 233, 255, 0.65)';
    ctx.lineWidth = 3;
    ctx.strokeRect(4, 4, canvas.width - 8, canvas.height - 8);
    ctx.font = '600 30px Georgia, serif';
    ctx.fillStyle = '#e6fbff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('MANIKALA RAMESH', canvas.width / 2, canvas.height / 2 + 2);
  }
  const labelTex = new THREE.CanvasTexture(canvas);
  labelTex.colorSpace = THREE.SRGBColorSpace;
  const labelGeo = new THREE.PlaneGeometry(1.5, 0.28);
  const labelMat = new THREE.MeshBasicMaterial({
    map: labelTex,
    transparent: true,
    opacity: 0.92,
  });
  const labelMesh = new THREE.Mesh(labelGeo, labelMat);
  labelMesh.position.set(0, 0.24, 1.6);
  labelMesh.rotation.x = -0.22;
  group.add(labelMesh);
  disposables.push(labelTex, labelGeo, labelMat);

  return {
    group,
    update(progress, elapsed, reducedMotion) {
      rings.forEach((ring, idx) => {
        const pulse = reducedMotion ? 1 : 0.88 + 0.12 * Math.sin(elapsed * 2.2 + idx);
        ring.material.opacity = ring.userData.targetOpacity * progress * pulse;
        if (!reducedMotion && idx === 1) {
          ring.rotation.z = elapsed * 0.22;
        }
      });
      beamMat.uniforms.uIntensity.value = progress;
    },
    dispose() {
      disposables.forEach((d) => d.dispose?.());
    },
  };
}
