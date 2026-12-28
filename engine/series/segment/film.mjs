import * as T from 'three';
import { createStage } from './core/stage.js';
import { installLook, reflect } from './look.mjs';
import { build } from './set.mjs';

export async function start() {
  const { tl, world, lang, captions, quality, notes, visual } = await (await fetch('/plan.json')).json();
  await document.fonts.load('850 50px Mont');
  const ctx = await createStage();
  installLook(ctx, visual);
  const { W, H, scene, renderer, camera } = ctx;
  const out = document.createElement('canvas');
  out.width = W;
  out.height = H;
  const g = out.getContext('2d', { alpha: false }),
    short = tl.cut === 'short';
  const director = build(ctx, world, short, quality, lang);
  window.drawFrame = (f, png) => {
    if (!Number.isInteger(f) || f < 0 || f >= tl.frames) throw Error('Bad frame');
    const shot = tl.shots.find((s) => s.end > f);
    const t = f / 30,
      u = (f - shot.start) / Math.max(1, shot.end - shot.start - 1);
    director(shot, t, u, notes[shot.id] || {});
    reflect(ctx, t);
    ctx.render(t);
    if (renderer.getContext().isContextLost() || renderer.getContext().getError())
      throw Error('WebGL context failed');
    g.drawImage(renderer.domElement, 0, 0);
    if (shot.archive) {
      g.strokeStyle = '#ffdf93';
      g.lineWidth = W * 0.008;
      g.strokeRect(W * 0.016, H * 0.024, W * 0.968, H * 0.952);
    }
    if (captions) {
      const cue = tl.cues[lang].find((c) => c.start <= f && f < c.end);
      if (cue) {
        const sz = short ? W * 0.061 : H * 0.061;
        g.font = '850 ' + sz + 'px Mont';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.lineJoin = 'round';
        g.strokeStyle = '#201628';
        g.fillStyle = '#fffcf0';
        g.lineWidth = sz * 0.16;
        const text = [
          cue.text,
          W * (short ? 0.47 : 0.5),
          H * (short ? 0.735 : 0.883),
          W * (short ? 0.8 : 0.84),
        ];
        g.strokeText(...text);
        g.fillText(...text);
      }
    }
    return png ? out.toDataURL() : out.toDataURL('image/jpeg', 0.965);
  };
  return {
    size: [renderer.domElement.width, renderer.domElement.height],
    aspect: camera.aspect,
    buffer: ctx.post.size,
    revision: T.REVISION,
    visual: ctx.wid.id,
    clock: ctx.L.DUR,
  };
}
