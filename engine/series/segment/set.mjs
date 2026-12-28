import * as T from 'three';
import { place, ss } from './core/cam.js';
import { cast } from './puppets.mjs';
import { location } from './room.mjs';
import { node, clear, box, ink, milk, bronze, disc } from './workshop.mjs';
import { prop } from './props.mjs';

function camera(ctx, short, aim, height, pan, zoom, depth) {
  const [x, y, z] = aim;
  const d = depth,
    h = height * (1 - zoom),
    lens = (2 * Math.atan(h / (2 * d)) * 180) / Math.PI;
  const eye = [x + pan, y + 0.12 * d, z + d];
  place(ctx, [...eye, x, y, z, lens]);
  ctx.setFocus(new T.Vector3(...aim), {
    range: Math.min(1, h * 0.39),
    max: short ? 4 : 5,
    farK: 0.47,
    nearK: 0.57,
  });
}
export function build(ctx, w, short, q, lang) {
  const puppets = cast(ctx, w, q);
  let last, stage, stageTick, item, tiles;
  return (s, t, u, notes) => {
    const A = s.camera === 'establish',
      B = s.camera === 'detail',
      C = s.camera === 'reaction';
    const many = (s.block === 'lineup' && C) || (s.block === 'ensemble' && !B);
    if (s.id !== last) {
      if (stage) clear(stage);
      stage = node(ctx.scene);
      stageTick = location(ctx, stage, w, s, { ...notes, gallery: many });
      tiles = [];
      if (many) {
        const extras = [...new Set([...w.claims, ...s.cast])].filter((k) => k !== 'j' && k !== 'o');
        const columns = short ? 4 : 6,
          scale = short ? 0.386 : 0.529;
        extras.forEach((k, i) => {
          const row = Math.floor(i / columns),
            col = i % columns;
          const n = Math.min(columns, extras.length - row * columns);
          const x = (col - (n - 1) / 2) * (short ? 0.589 : 0.865),
            y = (short ? 2.864 : 2.423) - row * (short ? 0.681 : 0.887);
          const z = -0.86;
          const panel = node(stage, x, y, z);
          panel.scale.setScalar(scale);
          box(panel, 0, 0, 0, 1.431, 1.51, 0.064, milk, 0.048);
          box(panel, 0, 0.085, 0.037, 1.31, 1.207, 0.031, ink, 0.024);

          box(panel, 0, -0.616, 0.217, 1.425, 0.289, 0.161, milk);
          disc(panel, 0, 0.72, 0.094, 0.061, 0.082, bronze);
          tiles.push({ k, x, y, z, panel, scale });
        });
      }
      const focusGroup = node(stage);
      item = prop(focusGroup, s, notes, short, lang);
      // Gallery portraits stay above the single foreground row. Keep the table to one side.
      if (!many && short && A && s.cast.length > 2 && !s.cast.includes('o')) {
        focusGroup.scale.setScalar(0.645);
      }
      if (many && s.block !== 'lineup') {
        focusGroup.position.x = short ? 0.465 : 0.617;
        focusGroup.scale.setScalar(short ? 0.64 : 0.81);
      }
      if (!many && short && A && s.cast.length > 2 && !s.cast.includes('o')) {
        focusGroup.scale.setScalar(0.645);
      }
      if (many && s.block === 'lineup') focusGroup.visible = false;
      last = s.id;
    }
    const crew = s.cast.filter((k) => k !== 'o'),
      cat = s.cast.includes('o');
    const pulse = (notes.beats || [0.28]).reduce(
      (m, b) => Math.max(m, Math.exp(-(((u - b) / 0.039) ** 2))),
      0,
    );
    const travel = ss(u),
      pan = (notes.reverse ? -1 : 1) * (0.19 - 0.43 * travel);
    const push = 0.093 * travel + 0.013 * pulse;
    const poster = s.prop === 'poster',
      seat = s.prop === 'chair';
    const catX0 = short ? (seat ? 0 : 0.427) : poster ? 0.68 : seat ? 0 : 0.619;
    const onGalleryTable = many && s.block !== 'lineup';
    const galleryScale = onGalleryTable ? (short ? 0.64 : 0.81) : 1;
    const galleryX = onGalleryTable ? (short ? 0.465 : 0.617) : 0;
    const catX = galleryX + catX0 * galleryScale + (notes.approach ? 0.166 * (1 - ss(u * 1.59)) : 0);
    const catY = (seat ? 0.584 : item.surface) * galleryScale;
    const catZ = (seat ? 0.076 : 0.48) * galleryScale;
    const spread = short ? 0.561 : poster ? 1.027 : 1.086;
    const focus = notes.focus || (cat && C ? 'o' : crew[0]);
    function actorX(i) {
      if (crew.length <= 2) return (i === 0 ? -1 : 1) * spread;
      return (i - (crew.length - 1) / 2) * (short ? 0.561 : 0.946);
    }
    const leadX = actorX(Math.max(0, crew.indexOf(focus)));
    const focusCat = focus === 'o' && cat;
    const large = crew.length > 2;
    if (many)
      camera(
        ctx,
        short,
        [0, short ? 1.53 : 1.36, 0.04],
        short ? 4.56 : 3.205,
        0.13 * pan,
        0.035 * travel,
        5.1,
      );
    else if (B || notes.focus === '*') {
      const center = Array.from(item.aim);
      if (cat && !poster) center[0] += 0.12;
      camera(
        ctx,
        short,
        center,
        short ? (poster ? 1.96 : 2.23) : poster || seat ? 1.59 : 1.101,
        pan * 1.71,
        push,
        2.24,
      );
    } else if (C && notes.focus !== '+') {
      const center = focusCat
        ? [catX, catY + 0.335, catZ]
        : [leadX, short ? (large ? 1.53 : 1.31) : 1.51, -0.125];
      camera(
        ctx,
        short,
        center,
        focusCat ? (short ? 1.96 : 1.052) : short ? 2.55 : 1.48,
        pan * 0.53,
        push,
        2.95,
      );
    } else {
      const center = short
        ? [0, poster ? 1.356 : 1.061, 0.07]
        : [crew.length === 1 ? -0.106 : 0, 1.16, 0.08];
      camera(
        ctx,
        short,
        center,
        short ? (large ? 4.19 : 3.807) : large ? 2.87 : 2.52,
        pan,
        push + 0.022,
        4.13,
      );
    }
    stageTick(t);
    item.animate(u, t, pulse);
    puppets.reset();
    if (many) {
      tiles.forEach(({ k, x, y, z, panel, scale }, i) => {
        const phase = ss((u - 0.026 * i) * 6);
        panel.position.y = y + 0.61 * (1 - phase);
        panel.visible = phase > 0;
        if (phase > 0)
          puppets.actor(
            k,
            s,
            t,
            u,
            x,
            panel.position.y - 1.26 * scale,
            z + 0.139,
            i + 1,
            scale * 0.952,
            0,
            x < 0 ? 1 : -1,
            true,
          );
      });
      if (crew.includes('j') || s.block === 'lineup')
        puppets.actor(
          'j',
          s,
          t,
          u,
          s.block === 'lineup' ? 0 : short ? -0.505 : -0.786,
          0,
          0.322,
          0,
          short ? 0.59 : 0.644,
          0.036 * pulse,
          1,
        );
    } else {
      crew.forEach((k, i) => {
        const enter = k === notes.enter ? ss((u - 0.16) * 4.55) : 1;
        const x = actorX(i) + (i ? 1 : -1) * (1 - enter) * 2.24;
        const bounce =
          s.pose === 'startle'
            ? 0.079 * pulse
            : s.pose === 'groove'
              ? 0.042 * (1 + Math.sin(7 * t + i))
              : 0;
        // Keep the heads in a crowd above the top of a sign, even on a narrow cut.
        const crowded = large && !cat && A;
        const sz = short
          ? crowded ? (i === 1 ? 1.1 : 0.973) : large ? 0.79 : 0.858
          : large ? 0.98 : 1;
        puppets.actor(k, s, t, u, x, 0, -0.208 - 0.099 * (i % 2), i, sz, bounce, x < 0 ? 1 : -1);
      });
    }
    if (cat)
      puppets.actor(
        'o',
        s,
        t,
        u,
        catX,
        catY,
        catZ,
        4,
        (short ? 0.726 : 1) * galleryScale,
        s.pose === 'paw' ? 0.021 * pulse : 0,
        -1,
      );
  };
}
