/* WID Series • frame-addressable 2D blocking. No remote assets or random state. */
'use strict';
function paintFrame(canvas, episode, tl, frame, lang, plain, cover = false) {
  const s = tl.shots.find((b) => b.end > frame),
    sec = frame / 30,
    u = (frame - s.start) / (s.end - s.start);
  const w = BOOK.world,
    loc = w.locations[s.location],
    art = episode.doc.art;
  const short = tl.cut === 'short',
    W = short ? 900 : 1600,
    H = short ? 1600 : 900;
  if (canvas.width !== tl.size[0] || canvas.height !== tl.size[1]) [canvas.width, canvas.height] = tl.size;
  const c = canvas.getContext('2d', { alpha: false }),
    ink = '#251e35',
    paper = '#fff7e4',
    gold = '#ffbf44',
    orange = '#fa603b';
  c.setTransform(1.2, 0, 0, 1.2, 0, 0);
  c.lineCap = 'round';
  c.lineJoin = 'round';
  const { sin, cos, PI } = Math,
    clamp = (x) => Math.min(1, Math.max(0, x)),
    ease = (x) => clamp(x) ** 2 * (3 - 2 * clamp(x)),
    pop = (x) => 1 - Math.cos(9 * x) * Math.exp(-6 * x);
  function group(x, y, k, a, run) {
    c.save();
    c.translate(x, y);
    c.scale(k, k);
    c.rotate(a);
    run();
    c.restore();
  }
  function shape(p, fill, stroke, lw = 5) {
    if (fill) {
      c.fillStyle = fill;
      c.fill(p);
    }
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = lw;
      c.stroke(p);
    }
  }
  function rect(x, y, l, h, f, r = 0, b = null, sw = 5) {
    const p = new Path2D();
    p.roundRect(x, y, l, h, r);
    shape(p, f, b, sw);
  }
  function disk(x, y, r, h, f, b = null, sw = 5) {
    const p = new Path2D();
    p.ellipse(x, y, r, h, 0, 0, 2 * PI);
    shape(p, f, b, sw);
  }
  function path(d, f, b = null, l = 5) {
    shape(new Path2D(d), f, b, l);
  }
  function line(d, b, l) {
    path(d, null, b, l);
  }
  function txt(t, x, y, size, color, max = 1500) {
    c.font = '850 ' + size + 'px Mont';
    c.fillStyle = color;
    c.textBaseline = 'middle';
    c.textAlign = 'center';
    c.fillText(t, x, y, max);
  }
  function grad(a, b, h = H) {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, a);
    g.addColorStop(1, b);
    return g;
  }
  const night = s.light === 'night',
    dusk = s.light === 'dusk',
    sun = s.light === 'dawn',
    accent = loc.color;
  const sky = night
    ? ['#192651', '#517197']
    : dusk
      ? ['#865490', '#ffc378']
      : sun
        ? ['#ef9890', '#fff2be']
        : ['#68cee1', '#ffefbd'];
  const floor = H * (short ? 0.73 : 0.835),
    A = W * 0.5,
    detail = s.camera === 'detail',
    close = s.camera === 'reaction';
  function clock(x, y, r) {
    disk(x, y, r, r, paper, ink, 8);
    for (let i = 0; i < 12; i++) group(x, y, 1, (i * PI) / 6, () => rect(-2, -r + 9, 4, 10, ink, 2));
    line('M' + x + ' ' + (y - r * 0.64) + ' V' + y + ' h' + r * 0.49, ink, 7);
    disk(x, y, 6, 6, orange);
  }
  function bg() {
    rect(-100, -200, W + 200, H + 400, grad(...sky));
    const drift = sin(sec * 0.3) * 9;
    disk(W * 0.74, H * 0.22, 81, 81, night ? '#fff8de' : '#fff1ad');
    for (let i = 0; i < 10; i++) {
      let x = i * 198 + drift - 87,
        top = floor * 0.52 + sin(i * 9.4) * 66;
      rect(x, top, 193, H, night ? '#293a62' : '#78a7b5', 8);
      for (let a = 1; a < 5; a++)
        for (let b = 0; b < 3; b++)
          rect(x + a * 36, top + 26 + b * 40, 18, 27, (i + a + b) % 3 ? '#35597756' : '#fff2a5b0', 3);
    }
    if (loc.set === 'water') {
      rect(-100, floor * 0.63, W + 200, H * 0.51, grad('#3495b4', '#164a76'));
      for (let i = 0; i < 55; i++)
        rect(
          ((i * 277) % W) + sin(sec + i) * 15,
          floor * 0.64 + ((i * 47) % (floor * 0.25)),
          34 + (i % 6) * 16,
          4,
          '#f6edce70',
          2,
        );
      let ship = ((sec * 16 + 260) % (W + 540)) - 270;
      group(ship, floor * 0.68 + sin(sec * 2) * 3, 0.9, 0, () => {
        rect(-32, -115, 70, 100, orange, 4, ink);
        rect(-120, -78, 230, 75, paper, 13, ink);
        for (let i = -3; i <= 3; i++) rect(25 * i - 7, -58, 16, 25, ink, 3);
        path('M-175 -17H176L137 30H-136Z', accent, ink);
      });
      for (let i = 0; i < W; i += 155) rect(i, floor - 163, 14, 170, ink, 6);
      rect(-100, floor - 169, W + 200, 18, ink, 7);
      if (s.location === 'window') {
        rect(-55, 0, W * 0.38, floor, accent);
        rect(25, 100, W * 0.28, floor * 0.53, night ? '#e6ad56' : '#ffd584', 26, ink, 12);
        rect(0, floor * 0.64, W * 0.36, 32, '#ce8b56', 8, ink);
        rect(65, 70, 135, 68, paper, 12, ink);
        txt('13', 132, 105, 42, ink);
      }
    } else if (loc.set === 'street') {
      for (const x of [-80, W * 0.72]) {
        let m = W * 0.36;
        rect(x, floor * 0.13, m, floor, '#ffd3a0', 12, ink);
        rect(x + 32, floor * 0.4, m - 64, floor * 0.7, night ? '#fdbe70' : '#438499', 16, ink);
        for (let n = 0; n < 8; n++)
          rect(x + (n * m) / 8, floor * 0.26, m / 8 + 1, 109, n % 2 ? paper : accent, 13);
        for (let n = 1; n < 5; n++) rect(x + (n * m) / 5 - 12, floor * 0.18, 24, 34, '#8b503f', 10);
      }
      line('M-50 50 Q' + A + ' ' + H * 0.31 + ' ' + (W + 50) + ' 40', ink, 6);
      for (let n = 0; n <= 12; n++) {
        let z = n / 12;
        disk(z * W, 66 + 2 * z * (1 - z) * (H * 0.31 - 60), 11, 15, gold, ink, 3);
      }
    } else {
      const bg = night ? '#23304a' : '#ffe2b4';
      rect(-100, -50, W + 200, H + 100, bg);
      for (let i = -1; i < W / 95 + 1; i++) rect(i * 95, 0, 4, floor, '#92653919');
      rect(-100, floor * 0.67, W + 200, H, accent);
      rect(-100, floor * 0.64, W + 200, 24, ink);
      if (s.location === 'cinema') {
        rect(80, 44, W - 160, floor - 130, '#fff0c4', 10, ink, 14);
        for (const x of [0, W - 155])
          for (let i = 0; i < 5; i++)
            rect(x + i * 34, -50, 44, floor + 40, i % 2 ? '#963348' : '#a84463', 16);
      } else {
        const x = W * 0.065,
          y = H * 0.087,
          m = W * 0.36,
          h = floor * 0.52;
        rect(x - 12, y - 12, m + 24, h + 24, accent, 22, ink);
        rect(x, y, m, h, grad(...sky, h), 14, ink);
        disk(x + m * 0.7, y + h * 0.35, 50, 50, night ? paper : '#ffefa6');
        for (let i = 0; i < 6; i++)
          rect(
            x + (m * i) / 6,
            y + h * 0.76 - sin(i * 5) * 18,
            m / 6,
            h * 0.24 + sin(i * 5) * 18,
            night ? '#344462' : '#739799',
          );
        rect(x + m / 2 - 6, y, 12, h, ink);
        rect(x, y + h * 0.55, m, 12, ink);
        for (let j = 0; j < 2; j++) {
          let Y = floor * (0.4 + 0.22 * j);
          for (let i = 0; i < 6; i++) {
            let ht = 56 + ((i * 53 + j * 5) % 64);
            rect(
              W * 0.64 + i * W * 0.049,
              Y - ht,
              W * 0.045,
              ht,
              [orange, gold, accent, paper][(i + j) % 4],
              6,
              ink,
              4,
            );
            rect(W * 0.64 + i * W * 0.049 + 6, Y - ht + 12, W * 0.045 - 12, 9, '#fff2c390', 2);
          }
          rect(W * 0.62, Y, W * 0.34, 19, '#a26347', 4, ink);
        }
        if (s.location === 'wash')
          for (let i = 0; i < 3; i++) {
            rect(52 + i * 255, floor - 273, 250, 278, paper, 15, ink);
            disk(177 + i * 255, floor - 142, 90, 90, '#69a6b0', ink, 14);
          }
        if (s.location === 'grill' || s.location === 'bakery')
          for (let i = 0; i < 12; i++) rect((i * W) / 12, -24, W / 12 + 1, 115, i % 2 ? paper : accent, 22);
        if (s.location === 'loft') {
          rect(A - 84, floor * 0.15, 168, 109, paper, 8, ink);
          for (let z = 0; z < 3; z++)
            rect(A - 62, floor * 0.15 + 21 + z * 24, [124, 95, 75][z], 11, z === 0 ? accent : orange, 4);
        }
      }
    }
    rect(-100, floor - 2, W + 200, H - floor + 140, grad('#fbb872', night ? '#795276' : '#cf7553'));
    for (let i = -10; i < 11; i++)
      line('M' + (A + i * 160) + ' ' + floor + ' l' + i * 86 + ' 500', '#55284438', 4);
    for (let i = 0; i < 5; i++) rect(-60, floor + i * i * 27, W + 120, 4, '#55284438');
    if (night || dusk) rect(-120, -100, W + 240, H + 200, night ? '#12235345' : '#b3362221');
    path('M0 0H' + W * 0.32 + 'L' + W * 0.78 + ' ' + H + 'H' + W * 0.32 + 'Z', '#fff4d21d');
  }
  function guest(k, pose, phase) {
    const who = w.cast[k],
      [hair, coat, trim] = who.colors,
      hat = who.style,
      side = phase % 2 === 0 ? 1 : -1;
    const swing = Math.sin(sec * 2.3 + phase) * 3,
      beat = Math.sin(PI * ease(u * 2)),
      lift = pose === 'startle' ? 80 * beat : pose === 'groove' ? 26 * sin(sec * 5) : 0;
    for (const d of [-1, 1]) {
      line('M' + d * 44 + ' -166 L' + d * 57 + ' -28', ink, 28);
      disk(d * 64, -24, 46, 21, hair, ink, 7);
    }
    group(0, swing - lift * 0.11, 1, 0, () => {
      path('M-81 -380Q0 -423 81 -380L119 -153Q0 -122 -119 -153Z', coat, ink, 10);
      line('M-92 -221 Q0 -195 92 -221', trim, 17);
      for (let d of [-1, 1]) {
        let b = d * (142 + lift * 0.35),
          y = -194 - (d === side ? lift + 40 * beat : 0);
        line('M' + d * 80 + ' -344 Q' + d * 135 + ' -305 ' + b + ' ' + y, ink, 23);
        disk(b, y, 24, 24, paper, ink, 7);
      }
      group(0, -472, 1, side * (0.035 * sin(sec * 1.5 + phase) + beat * 0.045), () => {
        if (hat === 'bob' || hat === 'bun') rect(-147, -128, 294, 250, hair, 85, ink, 9);
        if (hat === 'bun') disk(57, -126, 76, 72, hair, ink, 9);
        disk(0, 0, 133, 126, '#fff9ee', ink, 10);
        path(
          'M-129 -1Q-161 -161 -14 -143 Q142 -159 136 -4L96 -36 L65 -72 Q34 -45 -33 -57L-76 -77Z',
          hair,
          ink,
          7,
        );
        if (hat === 'curls') for (let n = -2; n < 3; n++) disk(n * 51, -109 + n * n * 9, 43, 39, hair);
        if (['cap', 'visor', 'chef'].includes(hat)) {
          if (hat === 'chef')
            for (let n = -1; n < 2; n++) disk(n * 63, -147 + Math.abs(n) * 9, 60, 58, trim, ink);
          else if (hat === 'cap') path('M-123 -102Q-115 -189 0 -172Q110 -167 116 -95Z', coat, ink, 9);
          rect(-137, -111, 268, 44, trim, 16, ink, 7);
          if (hat !== 'chef') rect(-131, -84, 302, 26, coat, 12, ink, 7);
        } else rect(63, -92, 56, 16, trim, 7, ink, 4);
        const blink = Math.pow(Math.max(0, cos(sec * 2.8 + phase * 1.1)), 50);
        for (let d of [-1, 1]) {
          disk(d * 91, 45, 20, 9, '#ffc5b5');
          if (hat === 'bob' && k === 'f') disk(d * 54, 15, 51, 49, null, trim, 8);
          disk(d * 49 + side * 7, 12, 12, Math.max(2, (1 - blink) * 22), ink);
          line('M' + d * 30 + ' -24l' + d * 38 + ' ' + (pose === 'judge' ? -14 : 5), ink, 7);
        }
        if (hat === 'chef') path('M-90 79Q0 112 90 79 Q0 205 -90 79', hair, ink);
        if (pose === 'startle') disk(0, 71, 13, 17, ink);
        else line('M-22 65Q0 ' + (pose === 'tears' || pose === 'cold' ? 43 : 84) + ' 22 65', ink, 7);
      });
    });
  }
  function actor(k, x, y, z, pose, phase) {
    const hero = k === 'j',
      cat = k === 'o',
      dy = pose === 'startle' ? Math.sin(PI * clamp(u * 3)) * 8 : 0;
    disk(x, y + 5, 111 * z, 14 * z, '#29123245');
    if (hero || cat) {
      const id = w.cast[k].id,
        m = cat ? 0.215 : 0.307;
      WIDCast.draw(c, id, x, y - dy, z * m, {
        pose: cat ? s.rig[1] : s.rig[0],
        amount: (s.pose === 'judge' ? 0.16 : 0.4) + 0.5 * ease(u * 3),
        t: sec,
        gaze: (x < A ? 0.7 : -0.7) * (0.56 + 0.43 * sin(sec * 2)),
        lookY: cat ? -0.4 : 0.18,
        blink: Math.max(0, Math.cos(sec * 2.1 + phase + 1)) ** 60,
      });
    } else group(x, y, z, 0, () => guest(k, pose, phase));
  }
  function prop(id, x, y, k, r) {
    group(x, y, k, r, () => {
      disk(0, 118, 156, 19, '#25153136');
      if (['poster', 'photo', 'card', 'letter', 'sign', 'ticket', 'stamp', 'map', 'tag'].includes(id)) {
        rect(-111, -123, 222, 249, paper, 13, ink, 9);
        if (['poster', 'photo', 'card'].includes(id)) {
          rect(-91, -98, 182, 151, accent, 7);
          WIDCast.draw(c, 'OREN_01', 0, 41, 0.144, { pose: 'idle', t: 0 });
          rect(-77, 72, 154, 12, ink, 6);
          rect(-51, 93, 102, 7, orange, 4);
        } else if (id === 'map') {
          line('M-74 88L-47 12L43 26L21 -66L88 -79', accent, 12);
          disk(-74, 88, 12, 12, orange);
          disk(88, -79, 12, 12, orange);
        } else if (id === 'letter') {
          path('M-109 -116L0 10L109 -116', null, ink, 6);
          disk(0, 5, 25, 25, orange, ink);
        } else {
          rect(-91, -92, 182, 22, orange, 5);
          for (let i = 0; i < 3; i++) rect(-67, -36 + i * 29, 134, 10, ink, 5);
          disk(39, 75, 32, 32, gold, ink);
          txt('★', 39, 76, 28, ink);
        }
      } else if (id === 'clock') {
        clock(0, 0, 125);
      } else if (id === 'tin' || id === 'bowl') {
        const col = id === 'tin' ? '#2d83be' : '#e36436';
        path('M-165 -10 L-140 96Q0 134 140 96L165 -10Z', col, ink, 10);
        disk(0, -14, 165, 43, id === 'tin' ? '#63c2ed' : paper, ink, 10);
        if (id === 'tin') line('M60 -3Q80 27 106 -7', '#1e567e', 9);
        else {
          disk(0, -11, 126, 22, '#a05732');
          line('M42 -15L132 -142', ink, 28);
          line('M42 -15L132 -142', paper, 15);
        }
        rect(-67, 49, 134, 21, paper, 10);
      } else if (id === 'chair') {
        for (let d of [-1, 1]) line('M' + d * 90 + ' 4l' + d * 15 + ' 132', ink, 19);
        rect(-114, -162, 225, 168, '#d6462e', 35, ink, 10);
        rect(-93, -133, 183, 77, '#ff7953', 18);
        rect(-143, -10, 286, 65, '#f75739', 20, ink, 10);
      } else if (id === 'reel' || id === 'camera') {
        if (id === 'camera') {
          rect(-87, -119, 74, 60, ink, 7);
          rect(-148, -78, 296, 185, '#3a445f', 18, ink, 9);
          disk(106, -48, 11, 11, orange);
        }
        disk(0, 12, 110, 110, id === 'reel' ? paper : ink, ink, 9);
        disk(0, 12, 72, 72, accent, ink);
        if (id === 'reel')
          for (let j = 0; j < 5; j++)
            disk(74 * cos(j * PI * 0.4 + sec), 12 + 74 * sin(j * PI * 0.4 + sec), 24, 24, ink);
        disk(-10, -3, 21, 21, paper);
      } else if (id === 'key') {
        line('M-34 -11L94 113L119 87 M56 74l25 -25', ink, 42);
        line('M-34 -11L94 113L119 87 M56 74l25 -25', gold, 24);
        disk(-60, -56, 69, 69, gold, ink, 9);
        disk(-60, -56, 26, 26, paper, ink);
      } else if (id === 'bell') {
        disk(0, 70, 40, 40, gold, ink);
        path('M-125 61Q-84 30 -87 -24C-87 -145 87 -145 87 -24Q84 30 125 61Z', gold, ink, 10);
        disk(0, -114, 15, 15, gold, ink);
      } else if (id === 'blanket') {
        for (let j = 2; j >= 0; j--) {
          rect(-143, -57 + j * 55, 286, 64, ['#4791bb', '#ffd6a3', '#ed8f51'][j], 22, ink, 8);
          rect(45, -51 + j * 55, 27, 51, paper, 8);
        }
      } else {
        rect(-147, -92, 294, 194, '#db8e46', 12, ink, 10);
        rect(-166, -117, 332, 58, '#ffbe6b', 9, ink, 9);
        rect(-38, -13, 76, 35, ink, 9);
      }
    });
  }
  bg();
  const ids = cover ? (art.hide_cat ? ['j', art.guest] : ['j', art.guest, 'o']) : s.cast;
  function rollCall() {
    const all = w.claims.filter((k) => k !== 'j');
    const seats = short ? 4 : 6;
    const steps = detail ? u : close ? 1 : 0;
    if (!detail && !close) {
      const q = 0.91 + 0.09 * ease(u * 5),
        dx = sin(u * PI) * 0.12;
      actor('j', W * (short ? 0.27 : 0.23), floor, short ? 1.08 : 1.1, 'startle', 1);
      group(
        W * (short ? 0.56 : 0.54),
        H * (short ? 0.27 : 0.435) - H * (1 - q),
        short ? 0.96 : 1.46,
        -0.06 + dx,
        () => {
          prop(s.prop, 0, 0, 1.25, 0);
          rect(-136, -212, 272, 57, orange, 12, ink, 6);
          txt(lang === 'en' ? 'MISSING' : 'HILANG', 0, -182, 36, paper, 243);
        },
      );
      if (u > 0.44) {
        let v = ease((u - 0.44) * 5);
        actor('k', W * (1.22 - 0.42 * v), floor + 25, short ? 0.9 : 1.02, 'startle', 3);
      }
      return;
    }
    rect(-100, 0, W + 200, H, grad('#243449', '#166d77'));
    for (let i = 0; i < all.length; i++) {
      let k = all[i],
        p = clamp((steps * 1.55 - i * 0.094) * 3.7),
        q = ease(p);
      if (!q) continue;
      const row = Math.floor(i / seats),
        count = Math.min(seats, all.length - row * seats),
        col = i % seats;
      const x = A + (col - (count - 1) / 2) * (W / (seats + 0.38)),
        y = (short ? 245 : 198) + row * (short ? 271 : 261);
      group(x, y - (1 - q) * 222, short ? 0.88 : 0.99, (1 - q) * 0.25, () => {
        rect(-107, -135, 214, 233, paper, 17, ink, 6);
        c.save();
        c.beginPath();
        c.roundRect(-95, -121, 190, 202, 10);
        c.clip();
        rect(-97, -125, 196, 215, w.cast[k].colors[2]);
        group(0, 244, 0.494, 0, () => guest(k, 'idle', i));
        c.restore();
        rect(-94, 53, 188, 33, ink, 6);
        txt(w.cast[k].claim, 0, 69, 22, paper, 167);
      });
    }
    if (close) {
      const z = ease(u * 3);
      const Y = floor + (short ? 129 : 189) + (1 - z) * 326;
      group(A, Y, short ? 1.1 : 0.94, 0, () =>
        WIDCast.draw(c, 'JULES_01', 0, 0, 0.32, {
          pose: 'startle',
          amount: z,
          t: sec,
          gaze: sin(u * 12),
          lookY: -0.87,
        }),
      );
      for (let d of [-1, 1])
        group(A + d * 229, Y - 435, 0.86, d * 0.09, () => {
          rect(-71, -55, 142, 96, gold, 15, ink, 7);
          txt(d === 1 ? '?!' : '12', 0, -4, 68, ink);
        });
    } else {
      const n = all.reduce((a, k, i) => a + Number(steps * 1.55 - i * 0.094 > 0), 0);
      const y = short ? 1068 : 657;
      rect(A - 147, y - 57, 294, 110, gold, 18, ink, 8);
      txt(String(n) + ' + 1', A, y, 65, ink);
    }
  }
  function drum() {
    const hasCat = ids.includes('o'),
      p1 = Math.exp(-(((u - 0.28) / 0.035) ** 2)),
      p2 = Math.exp(-(((u - 0.36) / 0.035) ** 2)),
      reply = hasCat ? Math.exp(-(((u - 0.67) / 0.056) ** 2)) : 0;
    const y = H * (short ? 0.585 : 0.62);
    if (!detail && !close) {
      actor('j', W * (short ? 0.19 : 0.245), floor, short ? 1.02 : 1.03, s.pose, 0);
    } else if (close && !hasCat) actor('j', A, floor + H * 0.23, short ? 1.65 : 1.43, s.pose, 0);
    const center = detail
        ? W * (short ? 0.61 : 0.5)
        : W * (short ? (close ? 0.28 : 0.475) : close ? 0.47 : 0.55),
      z = detail ? (short ? 1.45 : 1.73) : short ? 0.79 : 1.12;
    rect(0, y + 96 * z, W, H, '#ab6543', 0, ink, 8);
    rect(0, y + 96 * z, W, 48, '#f4b276', 8, ink, 7);
    if (hasCat && (close || !detail)) {
      const x = W * (short ? (close ? 0.607 : 0.788) : 0.704);
      WIDCast.draw(c, 'OREN_01', x, y + 96 * z, short ? (close ? 0.327 : 0.22) : close ? 0.433 : 0.247, {
        pose: 'paw',
        t: sec,
        gaze: -0.7,
        lookY: 0.43,
        amount: clamp(0.07 + (close ? ease(u * 2.5) : 0.38) - reply * 0.31),
      });
    }
    group(center, y, z, 0, () => {
      path('M-165 -10 L-140 96Q0 127 140 96L165 -10Z', '#d75839', ink, 9);
      disk(0, -14, 165, 43, paper, ink, 10);
      disk(0, -11, 126, 22, '#ba703a');
      rect(-67, 49, 134, 19, paper, 10);
      const hit = detail ? p1 + p2 : 0;
      if (!close)
        group(-318, -119, 0.98, -0.11 + 0.58 * hit, () => {
          if (detail) line('M-33 -26 L-400 -128', ink, 33);
          else line('M-33 -26 L-98 -20', ink, 19);
          line('M-28 -23L176 -8', ink, 34);
          line('M-28 -23L176 -8', paper, 20);
          disk(196, -7, 48, 25, paper, ink, 7);
          disk(-30, -22, 34, 34, '#fff1cb', ink, 7);
        });
      const ripple = detail ? hit : close ? reply : 0;
      if (ripple > 0.01)
        for (let d = -1; d < 2; d++)
          group(detail ? -118 : 118, -35, 1, d * 0.72, () =>
            line('M0 -24v-' + (8 + 42 * ripple), gold, 10),
          );
    });
  }
  function family() {
    rect(0, 0, W, H, '#0b193033');
    let list = w.claims;
    for (let i = 0; i < 12; i++) {
      const row = Math.floor(i / 6),
        x = (((i % 6) + 0.5) * W) / 6;
      actor(
        list[i],
        x,
        H * (0.48 + 0.23 * row) + 50 * (1 - ease(u * 6 - i * 0.18)),
        short ? 0.47 : 0.6,
        s.pose,
        i,
      );
    }
    if (ids.includes('o')) {
      const y = H * 0.78;
      rect(A - 220, y, 440, 230, '#dd8347', 22, ink);
      WIDCast.draw(c, 'OREN_01', A, y, 0.28, { pose: 'judge', amount: 0.8, t: sec, gaze: sin(sec) });
    }
  }
  if (!cover && s.block === 'lineup') rollCall();
  else if (!cover && s.block === 'rhythm') drum();
  else if (!cover && s.block === 'ensemble' && !detail) family();
  else if (cover || detail) {
    const x = A,
      y = H * (short ? 0.41 : 0.44),
      r = short ? 251 : 265;
    disk(x, y, r + 32, r + 32, ink);
    disk(x, y, r + 21, r + 21, gold);
    disk(x, y, r, r, '#fff2cf');
    for (let i = 0; i < 14; i++)
      group(x, y, 1, (i * PI) / 7 + sin(sec * 0.6) * 0.09, () =>
        path('M-10 -180L-26 -258L26 -258L10 -180Z', '#ffd576'),
      );
    const people = ids.filter((v) => v !== 'o');
    people
      .slice(0, 2)
      .forEach((v, i) =>
        actor(v, i ? W * 0.86 : W * 0.14, floor + H * 0.1, short ? 0.88 : 1.11, s.pose, i),
      );
    prop(
      cover ? art.prop : s.prop,
      x,
      y,
      (short ? 1.21 : 1.35) * (0.88 + 0.16 * pop(u * 3)),
      Math.sin(sec * 2) * 0.045 - 0.13,
    );
    if (ids.includes('o')) {
      let xx = W * (short ? 0.65 : 0.68),
        yy = floor - (cover ? 125 : 22);
      rect(xx - 172, yy, 346, 220, '#ba6741', 19, ink, 9);
      actor('o', xx, yy, 1.49, s.pose, 2);
    }
  } else {
    const xs = ids.filter((k) => k !== 'o'),
      cat = ids.includes('o');
    const push = (close ? (short ? 1.045 : 1.08) : 1) + 0.035 * ease(u),
      scale = short ? (xs.length > 2 ? 0.68 : 1.07) : 0.91;
    group(A, floor, push, 0, () => {
      c.translate(-A, -floor);
      xs.forEach((k, i) => {
        const l = cat ? (short ? 0.36 : 0.25) : 0.5,
          r = cat ? (short ? 0.61 : 0.54) : 0.8;
        const x =
          xs.length === 1
            ? W * l
            : W * ((short ? 0.23 : 0.18) + ((r - (short ? 0.23 : 0.18)) * i) / (xs.length - 1));
        actor(k, x, floor, scale * (k === 'j' ? 1.08 : 1), s.pose, i);
      });
      if (cat) {
        let x = W * (xs.length ? (short ? 0.73 : 0.76) : 0.5),
          y = floor - (short ? 107 : 177);
        rect(x - 189, y, 378, 430, '#b36c4b', 20, ink, 8);
        rect(x - 208, y, 416, 43, '#ffc476', 12, ink, 8);
        actor('o', x, y - 2, xs.length ? 0.96 : 1.6, s.pose, 4);
      }
      prop(
        s.prop,
        W * (cat ? (short ? 0.3 : 0.44) : 0.49),
        floor - 71 + 6 * sin(sec * 2),
        (short ? 0.77 : 0.67) * (0.93 + 0.07 * pop(u * 4)),
        0.04 * sin(sec * 1.7),
      );
    });
  }
  if (s.archive && !cover) {
    rect(19, 19, W - 38, H - 38, null, 12, paper, 7);
    for (let x = 44; x < W - 38; x += 60) {
      rect(x, 29, 35, 15, paper, 3);
      rect(x, H - 48, 35, 15, paper, 3);
    }
  }
  if (cover) {
    rect(245, 638, 1110, 186, ink, 29);
    txt(art.cover[lang], A, 733, 117, paper, 1045);
  } else if (!plain) {
    const cue = tl.cues[lang].find((q) => q.start <= frame && frame < q.end);
    let t = cue?.text;

    if (t) {
      const y = H * (short ? 0.79 : 0.883),
        size = short ? 52 : 58;
      c.font = '850 ' + size + 'px Mont';
      const width = Math.min(W * 0.89, c.measureText(t).width + 74);
      rect(A - width / 2, y - size * 0.86, width, size * 1.72, '#17142bf2', 22);
      txt(t, A, y + 1, size, paper, width - 48);
    }
  }
  return s;
}
