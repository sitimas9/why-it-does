'use strict';
const el = (id) => document.getElementById(id),
  entries = BOOK.episodes,
  world = BOOK.world;
let lang = 'en',
  cut = 'wide',
  idx = 0,
  f = 0,
  playing = false,
  cc = true,
  then = 0,
  last = '';
const project = () => entries[idx],
  timeline = () => project()[cut],
  clock = (f) =>
    [Math.floor(f / 1800), Math.floor(f / 30) % 60].map((n) => String(n).padStart(2, '0')).join(':');
function draw(frame) {
  const t = timeline(),
    ep = project();
  f = Math.max(0, Math.min(Math.floor(frame), t.frames - 1));
  const b = paintFrame(el('stage'), ep, t, f, lang, !cc);
  el('seek').value = f;
  el('time').textContent = clock(f) + ' / ' + clock(t.frames);
  if (last === b.id) return;
  last = b.id;
  const s = ep.doc.scenes[b.scene - 1],
    loc = world.locations[s.location];
  el('shot').textContent = b.id + ' • ' + b.camera;
  el('action').textContent = b.action;
  el('meta').textContent = loc.title[lang] + '  /  ' + s.light + (s.archive ? '  /  ARSIP' : '');
  el('vo').textContent = s.vo[lang];
  el('lang').textContent = 'Narasi · ' + lang;
  el('sound').textContent = s.sound;
  el('guard').textContent = ep.doc.guard;
  el('people').textContent = s.cast.map((k) => world.cast[k].name).join(' · ');
  el('anchor').textContent = loc.anchor;
  Array.from(el('scenes').children).forEach((btn, i) =>
    btn.setAttribute('aria-pressed', String(i + 1 === s.n)),
  );
}
function stop() {
  playing = false;
  el('play').textContent = 'Putar';
}
function tick(now) {
  if (!playing) return;
  const target = (now - then) * 0.03;
  draw(target);
  if (target >= timeline().frames - 1) stop();
  else requestAnimationFrame(tick);
}
function setup(frame = 0) {
  stop();
  last = '';
  const t = timeline();
  el('tag').textContent =
    project().doc.id === 'demo' ? 'Demo • di luar cerita' : 'Musim 01  /  Ruang produksi privat';
  el('episodes').replaceChildren(
    ...entries.map((e, i) => new Option(e.doc.id + '  ·  ' + e.meta.title[lang], i, false, i === idx)),
  );
  el('seek').max = t.frames - 1;
  el('stage').className = cut === 'short' ? 'vert' : '';
  el('scenes').replaceChildren();
  for (const s of t.shots.filter((q) => q.camera === 'establish')) {
    const b = document.createElement('button'),
      n = document.createElement('span');
    n.textContent = String(s.scene).padStart(2, '0') + '   ·   ' + clock(s.start);
    b.append(n, s.action);
    b.onclick = () => {
      stop();
      draw(s.start);
    };
    el('scenes').append(b);
  }
  for (const id of ['en', 'id', 'wide', 'short', 'cc'])
    el(id).setAttribute('aria-pressed', String([lang, cut, cc ? 'cc' : ''].includes(id)));
  el('next').hidden = entries.length === 1;
  el('next').textContent = idx === entries.length - 1 ? 'Kembali ke awal ↺' : 'Episode berikut →';
  draw(frame);
}
el('episodes').onchange = (e) => {
  idx = Number(e.target.value);
  setup();
};
el('next').onclick = () => {
  idx = (idx + 1) % entries.length;
  setup();
};
el('play').onclick = () => {
  if (playing) {
    stop();
    return;
  }
  if (f === timeline().frames - 1) f = 0;
  playing = true;
  then = performance.now() - f / 0.03;
  el('play').textContent = 'Jeda';
  requestAnimationFrame(tick);
};
el('seek').oninput = (e) => {
  stop();
  draw(+e.target.value);
};
for (const l of ['en', 'id'])
  el(l).onclick = () => {
    lang = l;
    setup(f);
  };
for (const c of ['wide', 'short'])
  el(c).onclick = () => {
    cut = c;
    setup(f >= timeline().frames ? 0 : f);
  };
el('cc').onclick = () => {
  cc = !cc;
  setup(f);
};
document.addEventListener('keydown', (e) => {
  if (e.target !== document.body) return;
  if (e.code === 'Space') {
    e.preventDefault();
    el('play').click();
  } else if (['ArrowLeft', 'ArrowRight'].includes(e.key)) {
    stop();
    draw(f + (e.key === 'ArrowLeft' ? -1 : 1));
  }
});
window.WIDReady = (async () => {
  await document.fonts.load('800 40px Mont');
  setup();
  const canvas = document.createElement('canvas');
  window.WIDFrame = (frame, l, plain, type = 'image/png') => {
    if (!Number.isInteger(frame) || frame < 0 || frame >= timeline().frames || !['en', 'id'].includes(l))
      throw Error('Frame / language');
    paintFrame(canvas, project(), timeline(), frame, l, plain);
    return canvas.toDataURL(type, 0.96).split(',')[1];
  };
  window.seriesSelect = (key, format) => {
    idx = entries.findIndex((x) => x.doc.id === key);
    if (idx < 0 || !['wide', 'short'].includes(format)) throw Error('Episode / cut');
    cut = format;
    setup();
    return timeline().frames;
  };
  return WIDCast.version === world.canon;
})();
