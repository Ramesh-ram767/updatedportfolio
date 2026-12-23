import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

// Raw GLB bounding box shows shoulder width along Z (0.290) and depth along X (0.179).
// Rotate 90° around Y to face the camera cleanly on initial load.
const INITIAL_MODEL_YAW = Math.PI / 2;

/**
 * Loads a GENUINE full-body GLB/GLTF 3D avatar from `url`.
 * - Decodes EXT_meshopt_compression + KHR_mesh_quantization via MeshoptDecoder.
 * - Triggers a bottom-to-top holographic materialization & glowing rising laser
 *   scan ring starting at the exact moment the GLB finishes loading!
 * - Single-pass onBeforeCompile shader keeps 1 draw call (safe on high-poly scans).
 */
export function loadAvatarModel(url, { onLoaded, onProgress, onMissing } = {}) {
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);

  const rootGroup = new THREE.Group();
  let disposed = false;
  const clipPlane = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0);
  const disposables = [];
  const holoUniforms = {
    uTime: { value: 0 },
    uRimColor: { value: new THREE.Color(0x3fe9ff) },
    uScanY: { value: 0 },
    uScanGlow: { value: 0 },
  };

  // Minimal calibration rings shown while loading or if GLB is missing
  const calibrationGroup = new THREE.Group();
  const wireRingGeo = new THREE.TorusGeometry(0.62, 0.006, 12, 64);
  const wireRingMat = new THREE.MeshBasicMaterial({
    color: 0x3fe9ff,
    transparent: true,
    opacity: 0.45,
  });
  const r1 = new THREE.Mesh(wireRingGeo, wireRingMat);
  r1.position.y = 1.1;
  r1.rotation.x = Math.PI / 2;
  const r2 = new THREE.Mesh(wireRingGeo, wireRingMat.clone());
  r2.position.y = 1.55;
  r2.scale.setScalar(0.72);
  r2.rotation.x = Math.PI / 2;
  calibrationGroup.add(r1, r2);
  rootGroup.add(calibrationGroup);
  disposables.push(wireRingGeo, wireRingMat, r2.material);

  // Glowing rising holographic laser scan ring (sweeps feet -> head during load-in)
  const scanRingGeo = new THREE.TorusGeometry(0.76, 0.018, 16, 80);
  const scanRingMat = new THREE.MeshBasicMaterial({
    color: 0x7ef3ff,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const scanRing = new THREE.Mesh(scanRingGeo, scanRingMat);
  scanRing.rotation.x = Math.PI / 2;
  rootGroup.add(scanRing);
  disposables.push(scanRingGeo, scanRingMat);

  // Soft outer halo band paired with the rising laser ring
  const scanHaloGeo = new THREE.RingGeometry(0.52, 1.04, 64);
  const scanHaloMat = new THREE.MeshBasicMaterial({
    color: 0x3fe9ff,
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const scanHalo = new THREE.Mesh(scanHaloGeo, scanHaloMat);
  scanHalo.rotation.x = -Math.PI / 2;
  rootGroup.add(scanHalo);
  disposables.push(scanHaloGeo, scanHaloMat);

  let avatarHeight = 2.35;
  let hasRealModel = false;
  let modelReadyTime = null; // Starts bottom-to-top reveal ONLY once GLB finishes loading!

  fetch(url, { method: 'HEAD' })
    .then((res) => {
      if (disposed) return;
      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || contentType.includes('text/html')) {
        onMissing?.('not-found');
        return;
      }

      loader.load(
        url,
        (gltf) => {
          if (disposed) return;
          const model = gltf.scene;

          // Orient shoulders facing camera cleanly before measuring bounds
          model.rotation.y = INITIAL_MODEL_YAW;
          model.updateMatrixWorld(true);

          const box = new THREE.Box3().setFromObject(model);
          const size = new THREE.Vector3();
          box.getSize(size);

          // Scale the 3D avatar mesh itself larger while leaving camera/platform unzoomed
          const targetHeight = 2.68;
          const scale = size.y > 0 ? targetHeight / size.y : 1;
          model.scale.setScalar(scale);

          // Center horizontally and seat feet flush on platform (y = 0.085)
          model.updateMatrixWorld(true);
          const scaledBox = new THREE.Box3().setFromObject(model);
          const scaledCenter = new THREE.Vector3();
          scaledBox.getCenter(scaledCenter);
          model.position.x -= scaledCenter.x;
          model.position.z -= scaledCenter.z;
          model.position.y += 0.085 - scaledBox.min.y;
          avatarHeight = targetHeight + 0.14;

          // Single-pass holographic Fresnel + scanlines + rising lightning edge shader
          model.traverse((child) => {
            if (!child.isMesh) return;
            const mats = Array.isArray(child.material) ? child.material : [child.material];
            mats.forEach((mat) => {
              mat.clippingPlanes = [clipPlane];
              mat.side = THREE.DoubleSide;
              mat.needsUpdate = true;

              if ('roughness' in mat) {
                mat.roughness = Math.min(mat.roughness ?? 0.62, 0.7);
              }
              if ('emissive' in mat) {
                mat.emissive = new THREE.Color(0x0c4452);
                mat.emissiveIntensity = 0.22;
              }

              mat.onBeforeCompile = (shader) => {
                shader.uniforms.uHoloTime = holoUniforms.uTime;
                shader.uniforms.uHoloRimColor = holoUniforms.uRimColor;
                shader.uniforms.uHoloScanY = holoUniforms.uScanY;
                shader.uniforms.uHoloScanGlow = holoUniforms.uScanGlow;

                shader.vertexShader = shader.vertexShader
                  .replace(
                    '#include <common>',
                    `#include <common>
                    varying vec3 vHoloWorldPos;`
                  )
                  .replace(
                    '#include <worldpos_vertex>',
                    `#include <worldpos_vertex>
                    vHoloWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`
                  );

                shader.fragmentShader = shader.fragmentShader
                  .replace(
                    '#include <common>',
                    `#include <common>
                    uniform float uHoloTime;
                    uniform vec3 uHoloRimColor;
                    uniform float uHoloScanY;
                    uniform float uHoloScanGlow;
                    varying vec3 vHoloWorldPos;`
                  )
                  .replace(
                    '#include <dithering_fragment>',
                    `#include <dithering_fragment>
                    vec3 holoN = normalize(normal);
                    vec3 holoV = normalize(vViewPosition);
                    float holoFresnel = pow(1.0 - max(dot(holoN, holoV), 0.0), 2.4);
                    float holoScan = 0.5 + 0.5 * sin(vHoloWorldPos.y * 68.0 - uHoloTime * 3.4);
                    float holoBand = smoothstep(0.90, 1.0, sin(vHoloWorldPos.y * 2.6 - uHoloTime * 1.4));
                    float scanEdge = exp(-abs(vHoloWorldPos.y - uHoloScanY) * 14.0) * uHoloScanGlow;
                    vec3 lightningEdge = vec3(0.45, 0.95, 1.0) * scanEdge * 2.4;
                    gl_FragColor.rgb += uHoloRimColor * (holoFresnel * 0.55 + holoScan * 0.06 + holoBand * 0.14) + lightningEdge;`
                  );
              };
            });
          });

          rootGroup.remove(calibrationGroup);
          rootGroup.add(model);
          hasRealModel = true;
          modelReadyTime = null; // will latch on next animation tick
          onLoaded?.({ height: targetHeight });
        },
        (xhr) => {
          if (disposed || !xhr.total) return;
          const pct = Math.min(100, Math.round((xhr.loaded / xhr.total) * 100));
          onProgress?.(pct);
        },
        () => {
          if (!disposed) onMissing?.('load-error');
        }
      );
    })
    .catch(() => {
      if (!disposed) onMissing?.('not-found');
    });

  return {
    group: rootGroup,
    update(_unusedProgress, elapsed, reducedMotion) {
      holoUniforms.uTime.value = reducedMotion ? 0 : elapsed;

      if (!hasRealModel) {
        clipPlane.constant = 0;
        if (!reducedMotion) {
          r1.position.y = 0.95 + Math.sin(elapsed * 1.4) * 0.18;
          r2.position.y = 1.48 - Math.sin(elapsed * 1.2) * 0.16;
          r1.material.opacity = 0.35 + 0.18 * Math.sin(elapsed * 2.0);
        }
        return;
      }

      if (reducedMotion) {
        clipPlane.constant = avatarHeight + 0.5;
        scanRingMat.opacity = 0;
        scanHaloMat.opacity = 0;
        holoUniforms.uScanGlow.value = 0;
        return;
      }

      if (modelReadyTime === null) {
        modelReadyTime = elapsed;
      }

      if (modelReadyTime === null) {
        modelReadyTime = elapsed;
      }

      // First pass (0 -> 2.3s): full bottom-to-top materialization reveal (clipPlane grows avatar).
      // Every 4.0s after: repeat the glowing rising cyan laser ring + halo + lightning shader sweep
      // across the fully visible avatar (2.3s sweep + 1.7s calm interval).
      const totalSinceReady = elapsed - modelReadyTime;
      const isInitialReveal = totalSinceReady < 2.3;
      const cyclePeriod = 4.0;
      const sweepDuration = 2.3;
      const cycleTime = isInitialReveal ? totalSinceReady : totalSinceReady % cyclePeriod;
      const isSweeping = cycleTime < sweepDuration;

      if (isSweeping) {
        const t = Math.min(cycleTime / sweepDuration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        const scanY = 0.08 + eased * avatarHeight;

        // Clip-plane hides geometry above laser only on the very first load-in reveal
        clipPlane.constant = isInitialReveal ? scanY : avatarHeight + 1.0;
        holoUniforms.uScanY.value = scanY;

        const ringAlpha = Math.sin(t * Math.PI) * (isInitialReveal ? 0.95 : 0.78);
        holoUniforms.uScanGlow.value = (isInitialReveal ? 1.0 : 0.85) * Math.sin(t * Math.PI);

        scanRing.position.y = scanY;
        scanRing.scale.setScalar(0.84 + 0.16 * Math.sin(t * Math.PI));
        scanRingMat.opacity = ringAlpha;

        scanHalo.position.y = scanY;
        scanHalo.scale.setScalar(0.88 + 0.16 * Math.sin(t * Math.PI));
        scanHaloMat.opacity = ringAlpha * 0.42;
      } else {
        clipPlane.constant = avatarHeight + 1.0;
        holoUniforms.uScanGlow.value = 0;
        scanRingMat.opacity = 0;
        scanHaloMat.opacity = 0;
      }
    },
    dispose() {
      disposed = true;
      rootGroup.traverse((child) => {
        if (!child.isMesh) return;
        child.geometry?.dispose?.();
        const mats = Array.isArray(child.material) ? child.material : [child.material];
        mats.forEach((m) => m?.dispose?.());
      });
      disposables.forEach((d) => d.dispose?.());
    },
  };
}
