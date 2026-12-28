// WID 3.1. Only the renderer can supply this profile, never a scene or a CLI flag.
import * as T from 'three';
import { bake } from './kit/mat.js';

export function installLook(ctx, settings) {
  if (settings.id !== 'WID-3.1.0') throw new Error('Profil visual tidak sesuai');
  const lock = (v) => {
    for (const q of Object.values(v)) if (typeof q === 'object' && q) lock(q);
    return Object.freeze(v);
  };
  Object.defineProperty(ctx, 'wid', { value: lock(settings) });
}

export function lighting(ctx, inside, night) {
  // Called after every state change. Absolute settings keep seeks independent of shot order.
  const { post, light } = ctx.wid;
  Object.assign(ctx.post.P, post, {
    fogDen: inside ? light.inFog : light.outFog,
    bloom: night ? light.nightBloom : light.dayBloom,
  });
  ctx.sun.intensity = (inside ? light.indoor : light.outdoor)[Number(night)];
  ctx.scene.environmentIntensity = light.fill[Number(night)];
}

let paving;
export function pavingMaterial() {
  if (paving) return paving;
  // Periodic, deterministic grain. Height gradients and roughness share the grout mask.
  const textures = bake(256, (u, v) => {
    const x = u * 3, y = v * 4;
    const joint = Math.min(Math.abs(y - Math.round(y)), Math.abs(x - Math.round(x)));
    const rim = Math.min(1, joint * 34);
    const grain = Math.sin((Math.round(u * 256) * 13 + Math.round(v * 256) * 193) * 12.4) * 0.017;
    const patch = Math.cos(u * 12 * Math.PI) * Math.sin(v * 6 * Math.PI);
    const base = 0.78 + grain + 0.025 * patch - (1 - rim) * 0.17;
    return [base, base * 0.87, base * 0.73, rim * 0.13 + grain, 0.78 + 0.105 * patch];
  }, { strength: 1.5, rep: [5, 4], rough: true });
  paving = new T.MeshStandardMaterial({ ...textures, roughness: 1, metalness: 0 });
  return paving;
}

// Thin leaf approximation. Backlight warms the chlorophyll without lighting the whole set.
const leaves = new Map();
export function leafMaterial(hex) {
  if (!leaves.has(hex)) {
    const m = new T.MeshStandardMaterial({ color: hex, roughness: 0.79 });
    m.onBeforeCompile = (s) => {
      s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `
        #if NUM_DIR_LIGHTS > 0
          float through = max(0.0, -dot(normal, directionalLights[0].direction));
          outgoingLight += diffuseColor.rgb * vec3(0.19,0.16,0.055) * through * through
                         * min(directionalLights[0].color, vec3(2.));
        #endif
        #include <opaque_fragment>`);
    };
    leaves.set(hex, m);
  }
  return leaves.get(hex);
}

export function castContact(shadow, ctx, x, y, z, size, bounce) {
  const gap = Math.max(0, bounce);
  const soft = Math.min(1, gap / ctx.wid.contact.height);
  shadow.material.opacity = ctx.wid.contact.strength * (1 - 0.64 * soft);
  shadow.position.set(x - ctx.sunDir.x * gap, y + 0.004, z - ctx.sunDir.z * gap);
  shadow.scale.set(size * (1 + soft * 0.22), size * (1 + soft * 0.51), 1);
}

// One mirrored view shared across all water shots. Never render the reflective plane into itself.
export function water(ctx, surface) {
  if (!ctx.pool) {
    const target = new T.WebGLRenderTarget(Math.round(ctx.W / 3), Math.round(ctx.H / 3),
      { type: T.HalfFloatType, depthBuffer: true });
    const camera = new T.PerspectiveCamera();
    const projection = new T.Matrix4();
    const mat = new T.ShaderMaterial({
      uniforms: { viewMap: { value: target.texture }, mirrorVP: { value: projection }, seconds: { value: 0 } },
      vertexShader: `varying vec3 wp;
        void main() {
          vec4 p = modelMatrix * vec4(position,1.);
          wp = p.xyz;
          gl_Position = projectionMatrix * viewMatrix * p;
        }`,
      fragmentShader: `varying vec3 wp;
        uniform sampler2D viewMap;
        uniform mat4 mirrorVP;
        uniform float seconds;
        void main() {
          vec4 p = mirrorVP * vec4(wp,1.);
          vec2 uv = 0.5 + 0.5 * p.xy / max(0.001,p.w);
          uv.y += 0.003 * sin(25. * wp.z + 2. * seconds + sin(wp.x * 6.));
          float edge = pow(1. - abs(normalize(cameraPosition - wp).y), 4.);
          vec3 reflection = min(texture2D(viewMap, clamp(uv,0.002,0.998)).rgb,vec3(2.));
          gl_FragColor = vec4(mix(vec3(0.045,0.285,0.33),reflection,0.15+0.31*edge),1.);
        }`,
    });
    ctx.pool = { target, camera, projection, mat };
  }
  ctx.waterSurface = surface;
  surface.material = ctx.pool.mat;
  surface.castShadow = false;
}

export function reflect(ctx, t) {
  const floor = ctx.waterSurface;
  if (!floor) return;
  const { target, camera, projection, mat } = ctx.pool;
  const renderer = ctx.renderer, current = ctx.camera, previous = renderer.getRenderTarget();
  const oldUpdate = renderer.shadowMap.autoUpdate;
  const plane = floor.position.y + 0.0175;
  const direction = current.getWorldDirection(new T.Vector3());
  camera.copy(current, false);
  camera.position.y = 2 * plane - current.position.y;
  direction.y *= -1;
  camera.up.y *= -1;
  camera.lookAt(direction.add(camera.position));
  camera.updateMatrixWorld();
  projection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
  mat.uniforms.seconds.value = t;
  floor.visible = false;
  try {
    renderer.setRenderTarget(target);
    renderer.clear();
    renderer.render(ctx.scene, camera);
  } finally {
    renderer.setRenderTarget(previous);
    renderer.shadowMap.autoUpdate = oldUpdate;
    floor.visible = true;
  }
}
