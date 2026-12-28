import * as T from 'three';
import * as M from './kit/mat.js';

export const ink = '#203043',
  milk = '#fff0ce',
  tomato = '#dd402d',
  mint = '#46c9bc',
  brass = '#e99d35';
export const bronze = M.paint(brass, { metal: 0.25, rough: 0.32 }),
  oak = M.wood({ n: 256, col: '#ab653f', boards: 5, tile: 2.5, seed: 55 });
export function node(parent, x = 0, y = 0, z = 0) {
  const a = new T.Group();
  a.position.set(x, y, z);
  parent.add(a);
  return a;
}
export function mesh(root, geometry, surface, x, y, z) {
  const m = new T.Mesh(geometry, typeof surface === 'string' ? M.matte(surface) : surface);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  root.add(m);
  return m;
}
export function box(p, x, y, z, w, h, d, m, r = 0) {
  const geometry = r ? M.G.rbox(w, h, d, r, 1) : new T.BoxGeometry(w, h, d);
  return mesh(p, m === oak ? M.G.boxUV(geometry) : geometry, m, x, y, z);
}
export function tube(p, coordinates, r, m) {
  return mesh(p, M.G.tube(coordinates, r, 8), m, 0, 0, 0);
}
export function round(p, x, y, z, r, h, m, top = r) {
  return mesh(p, new T.CylinderGeometry(top, r, h, 36), m, x, y, z);
}
export function disc(p, x, y, z, r, d, m) {
  const obj = round(p, x, y, z, r, d, m);
  obj.rotation.x = Math.PI / 2;
  return obj;
}
export function egg(p, x, y, z, a, b, c, m) {
  const e = mesh(p, new T.SphereGeometry(1, 24, 14), m, x, y, z);
  e.scale.set(a, b, c);
  return e;
}
export function graphic(p, x, y, z, w, h, paint, pixels = 512) {
  const cv = document.createElement('canvas');
  cv.width = pixels;
  cv.height = Math.round((pixels * h) / w);
  const g = cv.getContext('2d');
  g.scale(cv.width, cv.height);
  paint(g);
  const map = new T.CanvasTexture(cv);
  map.colorSpace = T.SRGBColorSpace;
  const mat = new T.MeshStandardMaterial({ map, roughness: 0.84, alphaTest: 0.45 });
  mat.userData.local = true;
  const face = mesh(p, new T.PlaneGeometry(w, h), mat, x, y, z);
  face.castShadow = false;
  face.receiveShadow = false;
  return face;
}
export function clear(group) {
  group.traverse((item) => {
    item.geometry?.dispose();
    if (item.material?.userData.local) {
      item.material.map?.dispose();
      item.material.dispose();
    }
  });
  group.removeFromParent();
}
export function dial(p, x, y, z, r) {
  const d = node(p, x, y, z);
  disc(d, 0, 0, 0, r, 0.08, ink);
  disc(d, 0, 0, 0.04, r * 0.92, 0.03, bronze);
  disc(d, 0, 0, 0.06, r * 0.82, 0.02, milk);
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    box(
      d,
      r * 0.69 * Math.sin(a),
      r * 0.69 * Math.cos(a),
      0.076,
      r * 0.042,
      r * 0.12,
      0.014,
      ink,
    ).rotation.z = -a;
  }
  for (const [a, l] of [
    [-0.84, 0.56],
    [1.22, 0.38],
  ]) {
    const pivot = node(d, 0, 0, 0.09);
    pivot.rotation.z = a;
    box(pivot, 0, (l * r) / 2, 0, r * 0.075, r * l, 0.014, ink);
  }
  disc(d, 0, 0, 0.114, 0.09 * r, 0.026, tomato);
  return d;
}
