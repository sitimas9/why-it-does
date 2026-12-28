import * as T from 'three';
import * as M from './kit/mat.js';
import { ss } from './core/cam.js';
import {
  box,
  mesh,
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

function print(p, k, heading) {
  const landscape = ['ticket', 'letter', 'sign', 'map', 'card'].includes(k);
  const w = landscape ? 0.93 : 0.79,
    h = landscape ? 0.59 : 1.078;
  box(p, 0, 0, 0, w + 0.022, h + 0.022, 0.028, milk, 0.01);
  graphic(
    p,
    0,
    0,
    0.015,
    w,
    h,
    (g) => {
      const rect = (c, ...v) => {
        g.fillStyle = c;
        g.fillRect(...v);
      };
      rect('#fff4d9', 0, 0, 1, 1);
      if (k === 'letter') {
        g.strokeStyle = tomato;
        g.lineWidth = 0.019;
        g.beginPath();
        g.moveTo(0, 0);
        g.lineTo(0.5, 0.57);
        g.lineTo(1, 0);
        g.stroke();
        rect(brass, 0.41, 0.43, 0.19, 0.18);
        return;
      }
      if (k === 'map') {
        rect(mint, 0.04, 0.04, 0.92, 0.92);
        for (let i = 0; i < 4; i++)
          for (let j = 0; j < 3; j++) rect(milk, 0.07 + i * 0.23, 0.065 + j * 0.31, 0.17, 0.234);
        g.strokeStyle = tomato;
        g.lineWidth = 0.045;
        g.beginPath();
        g.moveTo(0.1, 0.646);
        g.lineTo(0.5, 0.646);
        g.lineTo(0.5, 0.346);
        g.lineTo(0.81, 0.346);
        g.stroke();
        rect(ink, 0.77, 0.29, 0.091, 0.11);
        return;
      }
      if (k === 'ticket' || k === 'sign') {
        rect(k === 'ticket' ? brass : ink, 0.04, 0.06, 0.92, 0.88);
        if (k === 'ticket') {
          for (let i = 0; i < 8; i++) rect(ink, 0.68, 0.098 + i * 0.108, 0.018, 0.06);
          for (let i = 0; i < 5; i++) rect(ink, 0.74 + 0.037 * i, 0.26, 0.013 + (i % 2) * 0.01, 0.5);
        }
        rect(milk, 0.18, 0.464, 0.28, 0.09);
        g.beginPath();
        g.moveTo(0.43, 0.31);
        g.lineTo(0.55, 0.51);
        g.lineTo(0.43, 0.71);
        g.fill();
        return;
      }
      rect('#146969', 0.054, 0.216, 0.892, 0.596);
      g.fillStyle = '#ffda88';
      g.beginPath();
      g.ellipse(0.49, 0.508, 0.38, 0.28, 0, 0, Math.PI * 2);
      g.fill();
      g.save();
      g.beginPath();
      g.rect(0.057, 0.217, 0.886, 0.59);
      g.clip();
      g.scale(1 / 1000, w / h / 1000);
      WIDCast.draw(g, 'OREN_01', 500, (800 * h) / w, landscape ? 0.54 : 0.88, {
        pose: 'watch',
        t: 0.2,
        gaze: -0.2,
      });
      g.restore();
      rect(tomato, 0.051, 0.038, 0.898, 0.15);
      if (heading) {
        g.save();
        g.scale(1 / 1000, w / h / 1000);
        g.fillStyle = milk;
        g.font = '900 143px Mont';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText(heading, 500, (119 * h) / w, 815);
        g.restore();
      } else rect(milk, 0.2, 0.084, 0.6, 0.047);
      for (let i = 0; i < 2; i++) rect(ink, 0.156, 0.858 + i * 0.041, 0.68 - 0.12 * i, 0.021);
      for (let i = 0; i < 8; i++) rect('#cc9461', 0.083 + i * 0.118, 0.94, 0.007, 0.06);
    },
    768,
  );
  disc(p, 0, h * 0.49, 0.029, 0.036, 0.04, bronze);
}
function seat(p) {
  box(p, 0, 0.52, 0, 0.9, 0.126, 0.77, tomato, 0.055);
  for (const d of [-1, 1]) for (const e of [-1, 1]) round(p, d * 0.345, 0.246, e * 0.29, 0.039, 0.5, oak);
  for (const s of [-1, 1]) round(p, 0.346 * s, 0.94, -0.288, 0.034, 0.864, oak);
  box(p, 0, 1.21, -0.29, 0.85, 0.32, 0.12, tomato, 0.043);
}
export function prop(root, s, notes, short, lang) {
  const k = s.prop,
    poster = k === 'poster',
    chair = k === 'chair',
    object = node(root),
    height = chair ? 0 : poster ? 1.32 : 0.85;
  const surface = poster || chair ? 0 : 0.835;
  const x = short ? (poster ? 0 : -0.126) : 0;
  const z = poster ? 0.1 : 0.37;
  if (surface) {
    box(root, 0, 0.78, 0.23, short ? 1.53 : 2.22, 0.106, 0.96, oak, 0.028);
    box(root, 0, 0.703, 0.23, short ? 1.44 : 2.14, 0.06, 0.82, bronze, 0.014);
    for (const i of [-1, 1])
      for (const j of [-1, 1])
        round(root, i * (short ? 0.58 : 0.93), 0.35, 0.23 + j * 0.33, 0.06, 0.71, ink, 0.04);
  }
  let y = short && poster && s.camera === 'establish' ? 2.113 : height,
    move = () => {};
  if (short && poster && s.camera === 'establish') object.scale.setScalar(0.795);
  if (['poster', 'card', 'map', 'letter', 'ticket', 'photo', 'sign'].includes(k)) {
    print(object, k, notes.headline?.[lang]);
    if (poster) {
      box(object, 0, 0.525, -0.029, 0.891, 0.059, 0.052, oak, 0.012);
      for (const side of [-1, 1]) {
        box(object, 0.286 * side, 0.536, 0.022, 0.064, 0.09, 0.033, bronze, 0.012);
        round(object, 0.286 * side, 1.694, -0.028, 0.008, 2.33, ink);
      }
    }
    if (!poster) y += k === 'photo' ? 0.538 : 0.297;
    const second = notes.duplicate ? node(root) : null;
    if (second) print(second, k, notes.headline?.[lang]);
    move = (u, t, pulse) => {
      if (poster) {
        const p = ss(u * 5);
        object.rotation.z = -0.058 + 0.24 * Math.sin(17 * u) * Math.exp(-u * 7);
        object.rotation.x = -0.1 + 0.25 * (1 - p);
        object.position.y += 0.19 * (1 - p) - 0.043 * pulse;
        object.position.z += 0.47 * (1 - p);
      }
      if (second) {
        const enter = ss((u - 0.14) * 3.7);
        second.position.set(x + 1.8 * (1 - enter) + 0.182, y + 0.095 * (1 - enter) - 0.03, z + 0.14);
        second.rotation.z = 0.11 + 0.25 * (1 - enter);
      }
    };
  } else if (k === 'bowl') {
    mesh(
      object,
      M.G.lathe([
        [0, 0],
        [0.221, 0],
        [0.247, 0.038],
        [0.313, 0.189],
        [0.319, 0.208],
        [0.302, 0.22],
        [0.276, 0.205],
        [0.244, 0.103],
        [0.22, 0.078],
        [0, 0.074],
      ]),
      M.paint('#f95434'),
      0,
      0,
      0,
    );
    round(object, 0, 0.196, 0, 0.317, 0.023, milk);
    const striker = node(root);
    const finger = egg(striker, -0.027, 0, 0, 0.055, 0.119, 0.05, milk);
    finger.rotation.z = 0.27;
    egg(striker, -0.121, 0.121, 0, 0.127, 0.109, 0.072, milk);
    tube(
      striker,
      [
        [-0.219, 0.158, 0],
        [-0.528, 0.18, -0.024],
        [-0.795, 0.04, -0.13],
      ],
      0.035,
      ink,
    );
    striker.visible = notes.motion === 'tap' && notes.beats?.length > 0;
    move = (u, t, pulse) => {
      striker.position.set(x - 0.297, y + 0.484 - 0.162 * pulse, z + 0.045);
      striker.rotation.z = 0.08 - 0.11 * pulse;
      object.rotation.z = 0.014 * pulse;
    };
  } else if (k === 'clock') dial(object, 0, 0.397, 0, 0.394);
  else if (k === 'chair') seat(object);
  else if (k === 'camera') {
    box(object, 0, 0.222, 0, 0.69, 0.43, 0.32, ink, 0.056);
    box(object, -0.093, 0.457, 0, 0.23, 0.103, 0.22, M.steel(), 0.02);
    disc(object, 0.05, 0.22, 0.195, 0.156, 0.174, M.steel());
    disc(object, 0.05, 0.22, 0.289, 0.123, 0.02, ink);
    disc(object, 0.029, 0.26, 0.308, 0.048, 0.02, mint);
  } else if (k === 'reel') {
    disc(object, 0, 0.315, 0, 0.311, 0.104, M.steel());
    for (let i = 0; i < 6; i++)
      disc(
        object,
        0.18 * Math.sin(i * 1.047),
        0.315 + 0.18 * Math.cos(i * 1.047),
        0.059,
        0.076,
        0.025,
        ink,
      );
    disc(object, 0, 0.315, 0.06, 0.043, 0.034, bronze);
  } else if (k === 'key' || k === 'tag') {
    const hoop = mesh(object, new T.TorusGeometry(0.122, 0.04, 10, 40), bronze, -0.225, 0.17, 0);
    box(object, 0.075, 0.17, 0, 0.396, 0.075, 0.077, bronze, 0.012);
    for (let i = 0; i < 2; i++)
      box(object, 0.256 - 0.117 * i, 0.106, 0, 0.057, 0.151, 0.076, bronze, 0.012);
    if (k === 'tag') box(object, 0.075, 0.196, 0.09, 0.37, 0.306, 0.042, tomato, 0.022);
  } else if (k === 'stamp') {
    box(object, 0, 0.062, 0, 0.43, 0.124, 0.27, ink, 0.023);
    round(object, 0, 0.164, 0, 0.173, 0.134, tomato, 0.11);
    egg(object, 0, 0.29, 0, 0.125, 0.12, 0.125, oak);
  } else if (k === 'bell') {
    round(object, 0, 0.044, 0, 0.276, 0.088, ink);
    egg(object, 0, 0.11, 0, 0.237, 0.189, 0.236, bronze);
    round(object, 0, 0.317, 0, 0.039, 0.085, M.steel());
    round(object, 0, 0.365, 0, 0.075, 0.024, bronze);
  } else if (k === 'tin') {
    round(object, 0, 0.26, 0, 0.196, 0.511, M.steel());
    round(object, 0, 0.254, 0, 0.201, 0.451, tomato);
    round(object, 0, 0.303, 0, 0.202, 0.127, milk);
  } else if (k === 'blanket') {
    for (let i = 0; i < 3; i++)
      box(object, 0, 0.079 + i * 0.143, 0, 0.846, 0.151, 0.46, i === 1 ? milk : mint, 0.067);
    for (let i = -1; i <= 1; i++) box(object, 0.225 * i, 0.223, 0, 0.06, 0.453, 0.468, ink, 0.018);
  } else if (k === 'crate') {
    for (const i of [-1, 1]) {
      for (let j = 0; j < 3; j++)
        box(object, 0, 0.079 + 0.155 * j, i * 0.23, 0.811, 0.142, 0.052, oak, 0.006);
      box(object, i * 0.362, 0.24, 0, 0.076, 0.48, 0.54, oak, 0.012);
    }
  } else throw Error('Unknown prop ' + k);
  return {
    surface,
    aim: [x, y + (poster ? 0 : chair ? 0.74 : k === 'bowl' ? 0.192 : 0.167), z],
    animate(u, t, pulse) {
      object.position.set(x, y, z);
      object.rotation.set(0, 0.085 * Math.sin(2 * Math.PI * u), 0);
      const ramp = ss((u - 0.068) * 2.9),
        damp = Math.sin(26 * u) * Math.exp(-u * 8);
      if (notes.motion === 'slide') object.position.x += 0.81 * (1 - ramp) * (notes.reverse ? -1 : 1);
      if (notes.motion === 'drop') object.position.y += 0.51 * (1 - ramp) + 0.041 * Math.abs(damp);
      if (notes.motion === 'lift') object.position.y += 0.156 * ramp;
      if (notes.motion === 'turn') {
        if (k === 'reel' || k === 'clock') {
          const off = k === 'clock' ? 0.397 : 0.315;
          const a = ramp * 1.047;
          object.rotation.z = -a;
          object.position.x -= off * Math.sin(a);
          object.position.y += off * (1 - Math.cos(a));
        } else object.rotation.y += 1.145 * Math.sin(Math.PI * ramp);
      }
      if (notes.motion === 'tap' && k !== 'bowl') object.rotation.z -= 0.029 * pulse;
      move(u, t, pulse);
    },
  };
}
