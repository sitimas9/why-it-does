import * as T from 'three';
import { castContact } from './look.mjs';
import { ss } from './core/cam.js';

const guestLayout = { width: 480, height: 760, cx: 240, floor: 728, unitsPerMetre: 352 };
function create(ctx, w, k, draft) {
  const id = w.cast[k].id,
    layout = WIDCast.LAYOUT[id] || guestLayout;
  const { width, height, cx, floor, unitsPerMetre: ppm } = layout;
  const scale = draft ? 0.5 : 1;
  const canvas = document.createElement('canvas');
  canvas.width = width * scale;
  canvas.height = height * scale;
  const g = canvas.getContext('2d');
  const tex = new T.CanvasTexture(canvas);
  tex.colorSpace = T.SRGBColorSpace;
  tex.generateMipmaps = false;
  tex.minFilter = T.LinearFilter;
  const material = ctx.puppetMaterial(tex);
  const pw = width / ppm,
    ph = height / ppm;
  material.uniforms.inv.value.set(1 / pw, 1 / ph);
  const card = new T.Mesh(new T.PlaneGeometry(pw, ph), material);
  card.name = id;
  ctx.puppetShadow(card);
  ctx.scene.add(card);
  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = 128;
  shadowCanvas.height = 128;
  const b = shadowCanvas.getContext('2d'),
    grad = b.createRadialGradient(64, 64, 2, 64, 64, 63);
  grad.addColorStop(0, '#251b26db');
  grad.addColorStop(0.26, '#2c1c2b9c');
  grad.addColorStop(0.64, '#3023373b');
  grad.addColorStop(1, '#2c132800');
  b.fillStyle = grad;
  b.fillRect(0, 0, 128, 128);
  const shadow = new T.Mesh(
    new T.PlaneGeometry(k === 'o' ? 0.8 : 0.97, 0.29),
    ctx.keepAlpha(new T.MeshBasicMaterial({ map: new T.CanvasTexture(shadowCanvas), depthWrite: false })),
  );
  shadow.rotation.x = -Math.PI / 2;
  ctx.scene.add(shadow);
  return {
    hide() {
      card.visible = shadow.visible = false;
    },
    show(s, t, u, x, y, z, phase, sz, bounce, look, portrait = false) {
      card.visible = true;
      shadow.visible = y < 0.05 || k === 'o';
      card.position.set(x, y + bounce + (sz * (floor - height / 2)) / ppm, z);
      castContact(shadow, ctx, x, y, z, sz, bounce);
      card.scale.setScalar(sz);
      ctx.faceCamera(card);
      const light = ctx.L.STATES[ctx.state().split('_')[0]].puppet;
      const dir = ctx.sunDir,
        uniform = material.uniforms;
      for (const [name, value] of Object.entries(ctx.wid.puppet)) uniform[name].value = value;
      uniform.ldir.value
        .set(dir.x * Math.cos(card.rotation.y) - dir.z * Math.sin(card.rotation.y), dir.y)
        .normalize();
      if (light) {
        uniform.key.value.setRGB(...light.key);
        uniform.amb.value.setRGB(...light.amb);
      }
      g.setTransform(scale, 0, 0, scale, 0, 0);
      g.clearRect(0, 0, width, height);
      g.lineJoin = 'round';
      g.lineCap = 'round';
      if (k === 'o' || k === 'j') {
        const cat = k === 'o';
        WIDCast.draw(g, id, cx, floor, 1, {
          pose: s.rig[+cat],
          t,
          blink: Math.max(0, Math.cos(2.35 * t + phase + 1.2)) ** 86,
          amount: Math.min(
            1,
            (s.pose === 'judge' ? 0.21 : 0.42) + 0.46 * ss(u * 4) + 0.08 * Math.sin(t * 4),
          ),
          gaze: look * (0.8 + 0.11 * Math.sin(t * 2)),
          lookY: cat ? -0.35 : 0.19,
        });
      } else {
        g.save();
        if (portrait) {
          g.beginPath();
          g.rect(0, 0, width, floor - ppm * 0.862);
          g.clip();
        }
        g.translate(cx, floor);
        window.drawGuest(g, w, k, s.pose, phase, t, u);
        g.restore();
      }
      tex.needsUpdate = true;
    },
  };
}
export function cast(ctx, w, q) {
  const actors = new Map();
  return {
    reset() {
      actors.forEach((m) => m.hide());
    },
    actor(k, ...args) {
      if (!actors.has(k)) actors.set(k, create(ctx, w, k, q === 'draft' || q === 'proof'));
      actors.get(k).show(...args);
    },
  };
}
