import * as T from 'three';
import * as M from './kit/mat.js';
import {
  box,
  node,
  disc,
  round,
  tube,
  egg,
  dial,
  ink,
  milk,
  mint,
  brass,
  tomato,
  bronze,
  oak,
  graphic,
} from './workshop.mjs';

import { leafMaterial, lighting, water, pavingMaterial } from './look.mjs';

function greenery(p, x, y, z, s) {
  const pot = node(p, x, y, z);
  pot.scale.setScalar(s);
  round(pot, 0, 0.18, 0, 0.16, 0.36, tomato, 0.235);
  round(pot, 0, 0.34, 0, 0.246, 0.08, '#ff7851');
  for (let i = 0; i < 11; i++) {
    const a = i * 2.4,
      r = 0.12 + (i % 3) * 0.063,
      h = 0.66 + (i % 4) * 0.135;
    const leaf = egg(
      pot,
      Math.sin(a) * r,
      h - 0.14,
      Math.cos(a) * r,
      0.112,
      h * 0.36,
      0.048,
      leafMaterial(['#28604c', '#458267', '#81a35b'][i % 3]),
    );
    leaf.rotation.order = 'YXZ';
    leaf.rotation.y = a;
    leaf.rotation.x = r * 2;
  }
}
function pane(wall, x, y, z, w, h, night) {
  const window = node(wall, x, y, z);
  const r = w / 2;
  box(window, 0, h * 0.5, 0, w, h, 0.1, milk);
  disc(window, 0, h, 0, r, 0.1, milk);
  const sky = M.lampGlow(night ? 0.035 : 0.36);
  const glow = night ? '#274669' : new T.MeshBasicMaterial({ color: new T.Color(0.64, 1.34, 1.85) });
  if (!night) glow.userData.local = true;
  box(window, 0, h * 0.5, 0.055, w - 0.16, h, 0.02, glow);
  disc(window, 0, h, 0.055, r - 0.08, 0.021, glow);
  for (let i = 0; i < 6; i++) {
    const x = (i - 2.5) * w * 0.139,
      b = 0.34 + ((i * 7) % 5) * 0.095;
    box(
      window,
      x,
      b / 2,
      0.09,
      w * 0.14,
      b,
      0.02,
      night ? '#222945' : ['#87bdc3', '#ffb571', '#c8806e'][i % 3],
    );
    for (let j = 0; j < 3; j++) box(window, x, b - 0.094 - j * 0.092, 0.112, 0.045, 0.053, 0.01, sky);
  }
  box(window, 0, h * 0.5, 0.13, w - 0.12, 0.04, 0.05, milk);
  box(window, 0, h, 0.13, w - 0.1, 0.045, 0.05, milk);
  box(window, 0, (h + r) * 0.5, 0.14, 0.05, h + r, 0.04, milk);
  box(window, 0, 0, 0.1, w + 0.2, 0.11, 0.38, oak, 0.02);
}
function shelves(p, x, color, style) {
  const rack = node(p, x, 0, -1.98);
  box(rack, 0, 1.1, 0, 1.52, 2.2, 0.08, color);
  for (const s of [-1, 1]) box(rack, s * 0.74, 1.18, 0.12, 0.073, 2.36, 0.34, oak, 0.012);
  for (let i = 0; i < 5; i++) {
    const y = 0.13 + 0.466 * i;
    box(rack, 0, y, 0.145, 1.59, 0.07, 0.4, oak, 0.009);
    for (let j = 0; j < 4; j++) {
      const pos = (j - 1.5) * 0.337;
      const hue = [milk, mint, brass, tomato, '#ecaf88', ink][(i * 3 + j) % 6];
      if (style === 'bakery') {
        egg(rack, pos, y + 0.166, 0.19, 0.13, 0.099, 0.165, '#c46d2b').rotation.z = 0.3;
      } else if (style === 'grill' || (i + j) % 4 === 3) {
        round(rack, pos, y + 0.16, 0.15, 0.094, 0.24, hue);
        round(rack, pos, y + 0.28, 0.15, 0.1, 0.035, bronze);
        round(rack, pos, y + 0.16, 0.15, 0.095, 0.09, milk);
      } else {
        const h = 0.21 + 0.045 * ((i + j) % 4);
        box(rack, pos, y + 0.032 + h / 2, 0.16, 0.3, h, 0.31, hue, 0.012);
        box(rack, pos, y + 0.059 + h, 0.16, 0.32, 0.048, 0.32, hue, 0.01);
        box(rack, pos, y + 0.045 + h * 0.5, 0.321, 0.15, 0.058, 0.006, milk);
      }
    }
  }
}
function lamp(p, x, y, z, color) {
  const lamp = node(p, x, y, z);
  round(lamp, 0, 1.13, 0, 0.018, 2.08, ink);
  round(lamp, 0, 0.15, 0, 0.066, 0.17, bronze);
  round(lamp, 0, 0.04, 0, 0.26, 0.19, M.paint(color), 0.106);
  round(lamp, 0, -0.056, 0, 0.263, 0.025, bronze);
  egg(lamp, 0, -0.085, 0, 0.137, 0.081, 0.137, M.lampGlow(0.75));
  return lamp;
}
function board(p, color) {
  const board = node(p, 0, 1.69, -2.08);
  box(board, 0, 0, 0, 2.15, 1.63, 0.13, oak, 0.054);
  box(board, 0, 0, 0.07, 2.01, 1.48, 0.035, '#bb8052', 0.035);
  for (let i = 0; i < 7; i++) {
    const card = node(
      board,
      -0.76 + (i % 4) * 0.48 + 0.1 * (i >= 4),
      0.34 - 0.64 * (i >= 4),
      0.101 + i * 0.008,
    );
    card.rotation.z = 0.17 * Math.sin(i * 4);
    box(card, 0, 0, 0, 0.38, 0.5, 0.01, milk);
    box(card, 0, 0.063, 0.008, 0.313, 0.285, 0.006, [color, mint, '#e68456', '#eeb338'][i % 4]);
    disc(card, -0.064, 0.094, 0.012, 0.063, 0.006, milk);
    box(card, -0.032, -0.157, 0.01, 0.24, 0.022, 0.004, ink);
    disc(card, 0, 0.194, 0.016, 0.028, 0.023, tomato);
  }
}
function interior(p, k, color, night, style) {
  box(p, 0, 2.3, -2.32, 16, 4.7, 0.22, k === 'cinema' ? '#321535' : '#ffd4a2');
  box(p, 0, 0.565, -2.16, 16, 1.13, 0.1, color);
  for (let i = -14; i <= 14; i++) box(p, i * 0.35, 0.55, -2.102, 0.028, 1.08, 0.036, color);
  for (const h of [0.09, 1.14, 3.12]) box(p, 0, h, -2.08, 16, 0.084, 0.14, oak);
  if (k === 'wash') {
    for (const x of [-1.4, 0, 1.4]) {
      box(p, x, 0.94, -1.77, 1.34, 1.83, 0.65, milk, 0.065);
      disc(p, x, 0.93, -1.409, 0.555, 0.122, M.steel());
      disc(p, x, 0.93, -1.331, 0.462, 0.09, ink);
      disc(p, x, 0.93, -1.28, 0.346, 0.025, color);
      for (let j = 0; j < 3; j++) disc(p, x + 0.32 - j * 0.19, 1.64, -1.412, 0.05, 0.09, j ? mint : tomato);
    }
    shelves(p, -2.95, color, k);
  } else if (k === 'cinema' || k === 'parlor') {
    box(p, 0, 1.93, -1.88, 3.7, 2.12, 0.08, milk);
    for (const d of [-1, 1])
      for (let j = 0; j < 12; j++)
        round(p, d * (1.63 + j * 0.19), 1.9, -1.73 - 0.09 * (j % 2), 0.16, 3.8, j % 2 ? color : '#9c3653');
    for (let i = -6; i <= 6; i++) disc(p, i * 0.25, 3.11, -1.58, 0.042, 0.04, M.lampGlow(0.3));
  } else {
    pane(p, -2.07, 0.77, -2.146, 1.56, 1.37, night);
    if (style === 'shelves' || k === 'bakery' || k === 'grill') shelves(p, 0, color, k);
    else board(p, color);
    shelves(p, 2.04, color, k);
    greenery(p, -1.64, 0.81, -1.67, 0.58);
    if (k === 'loft') {
      for (let j = 0; j < 10; j++)
        box(p, 2.4 + j * 0.25, 0.14 + j * 0.186, -0.84, 0.31, 0.105, 0.86, oak, 0.016);
      tube(
        p,
        [
          [2.4, 0.16, -0.42],
          [2.4, 0.96, -0.42],
          [2.56, 1.11, -0.42],
          [4.78, 2.76, -0.42],
        ],
        0.038,
        bronze,
      );
    }
    if (k === 'grill') box(p, 0, 0.012, 0, 10, 0.02, 0.055, brass);
    dial(p, 1.015, 2.65, -1.81, 0.271);
  }
  greenery(p, -2.02, 0, -0.4, 1.19);
  greenery(p, 2.31, 0, -0.21, 0.89);
  const lamps = [lamp(p, -1.32, 2.28, -0.86, tomato), lamp(p, 1.34, 2.44, -1.11, color)];
  const light = new T.PointLight(0xffba61, night ? 5 : 1.3, 5);
  light.position.set(-1.3, 2, -0.8);
  p.add(light);
  return (t) => lamps.forEach((l, i) => (l.rotation.z = 0.025 * Math.sin(t * 1.9 + i)));
}
function exterior(ctx, p, k, color, night, byWater, notes) {
  const bed = box(p, 0, 0, -6, 36, 0.035, 8, '#bea186');
  if (byWater) water(ctx, bed);
  if (byWater) {
    for (let i = -5; i <= 5; i++) box(p, i * 0.64, 0.51, -1.27, 0.062, 1.02, 0.07, '#205374');
    for (const y of [0.18, 0.63, 1.01]) box(p, 0, y, -1.26, 12, 0.055, 0.072, '#205374');
    for (let j = 0; j < 9; j++)
      box(p, j * 0.81 - 3.42, 0.019, -2.35 - (j % 3) * 0.91, 0.64, 0.01, 0.054, '#83d8df');
  }
  for (let i = -3; i <= 3; i++) {
    const z = byWater ? -9 : -3.68,
      x = i * 2.12;
    box(
      p,
      x,
      1.48,
      z,
      2.07,
      3.55 + Math.sin(i * 16),
      1.5,
      [color, '#e4ae77', '#ef805e', '#5ca99f'][Math.abs(i)],
    );
    pane(p, x, 0.12, z + 0.81, 1.37, 1.24, night);
    for (let j = -4; j <= 4; j++) {
      const c = j % 2 === 0 ? milk : color;
      box(p, x + j * 0.222, 2.22, z + 1.07, 0.223, 0.061, 0.88, c).rotation.x = 0.31;
      egg(p, x + j * 0.222, 2.079, z + 1.48, 0.113, 0.098, 0.035, c);
    }
  }
  if (byWater) {
    box(p, 1.99, 1.4, -1.99, 2.07, 2.8, 1.2, color, 0.04);
    pane(p, 1.99, 0.98, -1.38, 1.51, 0.91, night);
    dial(p, 1.99, 2.62, -1.11, 0.29);
    if (notes.number)
      graphic(p, 1.99, 1.75, -1.16, 0.48, 0.3, (g) => {
        g.fillStyle = ink;
        g.fillRect(0, 0, 1, 1);
        g.fillStyle = milk;
        g.font = '850 .73px Mont';
        g.textAlign = 'center';
        g.fillText(notes.number, 0.5, 0.76);
      });
  } else {
    if (k === 'square') {
      round(p, 0, 0.006, 0, 1.75, 0.016, '#d89763');
      round(p, 0, 0.016, 0, 1.55, 0.01, '#e6c692');
      dial(p, 0, 2.6, -1.97, 0.35);
    }
    greenery(p, -2.3, 0, -0.93, 1.12);
    greenery(p, 2.4, 0, -0.4, 1.14);
  }
  const flags = [];
  for (let j = 0; j < 13; j++) {
    const x = (j - 6) * 0.49,
      y = 2.52 + x * x * 0.083;
    flags.push(box(p, x, y, -1.84, 0.26, 0.29, 0.016, [mint, milk, tomato, brass][j % 4]));
  }
  tube(
    p,
    [-3, -1.5, 0, 1.5, 3].map((x) => [x, 2.67 + x * x * 0.083, -1.84]),
    0.009,
    ink,
  );
  return (t) => flags.forEach((f, i) => (f.rotation.x = 0.18 + 0.23 * Math.sin(3 * t + i)));
}
export function location(ctx, p, w, shot, notes) {
  const loc = w.locations[shot.location],
    inside = loc.set === 'room',
    night = shot.light === 'night';
  const state = { dawn: 'dawn', day: 'day', dusk: 'hillgold', night: 'moon' }[shot.light];
  ctx.setState(state, inside, true);
  ctx.setShadow({ cx: 0, cz: 0, half: 5, dist: 30, near: 5, far: 60, normalBias: 0.006, bias: -0.00035 });
  ctx.scene.background = new T.Color(night ? '#233059' : shot.light === 'day' ? '#72d1ef' : '#ffb080');
  ctx.waterSurface = null;
  lighting(ctx, inside, night);
  box(p, 0, -0.091, 0.96, 16, 0.18, loc.set === 'water' ? 5 : 12, loc.set === 'street' ? pavingMaterial() : oak);
  if (notes.gallery) {
    box(p, 0, 2.15, -2.15, 14, 5, 0.1, loc.color);
    for (let i = -6; i <= 6; i++) box(p, i * 0.59, 1.65, -2.04, 0.027, 5, 0.08, bronze);
    for (const y of [0.62, 3.45]) box(p, 0, y, -1.95, 9, 0.056, 0.24, oak);
    return () => {};
  }
  return inside
    ? interior(p, shot.location, loc.color, night, notes.style)
    : exterior(ctx, p, shot.location, loc.color, night, loc.set === 'water', notes);
}
