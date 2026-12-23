import * as THREE from 'three';

/**
 * Lightweight floating holographic energy particles around the central platform.
 */
export function createSceneEffects(count = 110) {
  const positions = new Float32Array(count * 3);
  const speeds = new Float32Array(count);

  for (let i = 0; i < count; i += 1) {
    const angle = Math.random() * Math.PI * 2;
    const radius = 0.7 + Math.random() * 2.3;
    positions[i * 3] = Math.cos(angle) * radius;
    positions[i * 3 + 1] = Math.random() * 3.1;
    positions[i * 3 + 2] = Math.sin(angle) * radius;
    speeds[i] = 0.18 + Math.random() * 0.35;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const material = new THREE.PointsMaterial({
    color: 0x3fe9ff,
    size: 0.032,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const points = new THREE.Points(geometry, material);

  return {
    group: points,
    update(progress, delta, reducedMotion) {
      material.opacity = 0.65 * progress;
      if (reducedMotion) return;
      const posAttr = geometry.getAttribute('position');
      for (let i = 0; i < count; i += 1) {
        let y = posAttr.getY(i) + speeds[i] * delta;
        if (y > 3.2) y = 0.08;
        posAttr.setY(i, y);
      }
      posAttr.needsUpdate = true;
    },
    dispose() {
      geometry.dispose();
      material.dispose();
    },
  };
}
