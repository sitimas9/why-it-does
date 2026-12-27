/* WHY IT DOES · canonical vector artwork. Revision 1.0.0.
   The episode may supply movement but no anatomy, paint, clothes or new markings. */
(function () {
  'use strict';
  const pi = Math.PI,
    tau = 2 * pi,
    sin = Math.sin,
    cos = Math.cos,
    max = Math.max,
    min = Math.min;
  const clamp = (x) => max(0, min(1, x)),
    mix = (a, b, v) => a + (b - a) * v;
  const frac = (x) => x - Math.floor(x),
    rand = (i) => frac(sin(412.312 * i + 87.3) * 9123.653);
  function smooth(a, b, t) {
    const u = clamp((t - a) / (b - a));
    return u * u * (3 - 2 * u);
  }
  const band = (t, a, b, c, d) => smooth(a, b, t) * (1 - smooth(c, d, t));
  const INK = '#201a2b',
    cream = '#fff6dc',
    gold = '#ffdb62',
    sky = '#a8f7ff';
  function kit(g) {
    const paint = (p, c, s, w = 1) => {
      if (c) {
        g.fillStyle = c;
        g.fill(p);
      }
      if (s) {
        g.strokeStyle = s;
        g.lineWidth = w;
        g.stroke(p);
      }
    };
    const path = (d, c, s, w) => paint(typeof d === 'string' ? new Path2D(d) : d, c, s, w);
    const disk = (x, y, a, b, c, s, w, r = 0) => {
      let p = new Path2D();
      p.ellipse(x, y, a, b, r, 0, tau);
      paint(p, c, s, w);
    };
    const rect = (x, y, a, b, c, r = 0, s, w) => {
      let p = new Path2D();
      p.roundRect(x, y, a, b, r);
      paint(p, c, s, w);
    };
    const line = (d, s, w = 3) => path(d, null, s, w);
    function stops(v, cs) {
      cs.forEach((c, i) => v.addColorStop(i / (cs.length - 1), c));
      return v;
    }
    const grad = (x, y, xx, yy, ...cs) => stops(g.createLinearGradient(x, y, xx, yy), cs);
    const halo = (x, y, r, ...cs) => stops(g.createRadialGradient(x, y, 0, x, y, r), cs);
    const group = (x, y, k, f, a = 0) => {
      g.save();
      g.translate(x, y);
      g.scale(k, k);
      g.rotate(a);
      f();
      g.restore();
    };

    g.lineCap = 'round';
    g.lineJoin = 'round';
    return { path, line, group, rect, disk, grad, halo };
  }
  const SERIES = 'WID-DUO-1.0.0';
  const IDS = Object.freeze(['JULES_01', 'OREN_01']);
  const POSES = Object.freeze({
    JULES_01: Object.freeze([
      'idle',
      'curious',
      'cold',
      'startle',
      'blink',
      'sneeze',
      'hiccup',
      'tears',
      'groove',
    ]),
    OREN_01: Object.freeze(['idle', 'watch', 'cold', 'startle', 'blink', 'paw', 'judge', 'groove']),
  });
  const LAYOUT = Object.freeze({
    JULES_01: Object.freeze({ width: 1280, height: 2240, cx: 640, floor: 2130, unitsPerMetre: 1000 }),
    OREN_01: Object.freeze({ width: 1200, height: 1000, cx: 600, floor: 900, unitsPerMetre: 1200 / 0.84 }),
  });
  const variants = (id, s = {}) => {
    if (!IDS.includes(id)) throw Error('Unknown WID cast ID: ' + id);
    for (const k of Object.keys(s))
      if (!['t', 'pose', 'amount', 'gaze', 'lookY', 'blink'].includes(k))
        throw Error('Locked appearance. No control named ' + k);
    const { pose = 'idle', amount = 1, t = 0, gaze = 0, lookY = 0, blink = 0 } = s;
    if (!POSES[id].includes(pose)) throw Error('Unknown pose ' + pose + ' for ' + id);
    if (
      ![t, amount, gaze, lookY, blink].every(Number.isFinite) ||
      amount < 0 ||
      amount > 1 ||
      Math.abs(gaze) > 1 ||
      Math.abs(lookY) > 1 ||
      blink < 0 ||
      blink > 1
    )
      throw Error('Pose outside limits');
    return { pose, t, amount, gaze, lookY, blink, p: (key) => (key === pose ? amount : 0) };
  };
  function tabby(g, S) {
    const { t, p, gaze, lookY, blink: shut } = S,
      { line, path, disk, grad, group, halo } = kit(g);
    const arch = p('startle'),
      breath = sin(t * 3.5),
      fuzz = 0.96 * arch + 0.31 * p('cold');
    const bristle = sin(t * 26) * arch * 0.48,
      paw = p('paw'),
      watch = p('watch'),
      judge = p('judge'),
      dance = p('groove');
    const flinch = arch;
    const orange = '#f89331',
      rusty = '#bb4d23',
      light = '#ffedae',
      white = '#fff1cf';
    function foot(x, y, side, back) {
      const X = x + 36 * side + arch * side * 29;
      if (x === 351 && paw > 0) {
        const dx = x - 226 * paw,
          dy = 872 - 98 * paw;
        const d = 'M' + X + ' ' + y + ' Q' + (x + 14) + ' ' + (y + 155) + ' ' + dx + ' ' + dy;
        line(d, INK, 93);
        line(d, orange, 72);
        disk(dx - 8, dy, 47, 28, white, INK, 8, -0.17 * paw);
        for (const j of [-1, 1]) line('M' + (dx - 22 + j * 9) + ' ' + (dy + 22) + ' l-3 -12', INK, 4);
        return;
      }
      const shape =
        'M' +
        (X - 41) +
        ' ' +
        y +
        ' L' +
        (x - 33) +
        ' 840 Q' +
        (x - 74) +
        ' 857 ' +
        (x - 53) +
        ' 892 Q' +
        x +
        ' 905 ' +
        (x + 38) +
        ' 890 L' +
        (X + 56) +
        ' ' +
        (y + 14) +
        'Z';
      path(shape, back ? '#bd5927' : orange, INK, 11);
      disk(x - 11, 875, 47, 24, back ? '#dbad84' : white, INK, 8);
      line('M' + (x - 28) + ' 895 q-2 -12 4 -17 M' + (x - 7) + ' 895 q-2 -12 5 -16', INK, 5);
    }
    function backFur(extra = 0, force = 1) {
      let d = 'M337 581';
      for (let i = 0; i <= 19; i++) {
        const x = 337 + 27 * i,
          s = i / 19,
          y = 589 - (151 + 215 * force * arch + 8 * breath) * Math.pow(sin(pi * s), 0.7) - extra;
        if (!i) {
          d += ' L' + x + ' ' + y;
          continue;
        }
        const amp = i === 19 ? 0 : force * fuzz * (32 + rand(i) * 41);
        d += ' L' + (x - 15 + 17 * fuzz * force) + ' ' + (y - amp) + ' L' + x + ' ' + y;
      }
      return d;
    }
    // Tail taper follows a sampled curve. Increasing radius gives a bottlebrush silhouette.
    const centre = (p) => [
      819 + 224 * sin(p * 2.32) + p * 30 + sin(3 * t + p) * 24 * p + 5 * bristle,
      624 - 369 * p - 108 * fuzz * p + 48 * p * sin(3 * t + 2 * p),
    ];
    const edges = [[], []];
    for (let j = 0; j <= 76; j++) {
      const p = j / 76,
        [x, y] = centre(p),
        [a, b] = centre(p + 0.001);
      const ang = Math.atan2(b - y, a - x) + pi / 2,
        taper = Math.sqrt(clamp((1 - p) * 6));
      for (let n = 0; n < 2; n++) {
        const r = (40 - 7 * p + (28 + 30 * (j % 2) * rand(j + n * 80)) * fuzz) * taper * (n ? -1 : 1);
        edges[n].push([x + cos(ang) * r, y + sin(ang) * r]);
      }
    }
    const tail = new Path2D(
      'M' +
        edges[0]
          .concat(edges[1].reverse())
          .map((q) => q.join(' '))
          .join(' L') +
        'Z'
    );
    path(tail, orange, INK, 11);
    g.save();
    g.clip(tail);

    for (const p of [0.14, 0.32, 0.51, 0.7, 0.94]) {
      const [x, y] = centre(p),
        [x2, y2] = centre(p + 0.0001);
      group(
        x,
        y,
        1,
        () => line('M-116 -12 Q0 9 116 -12', p > 0.9 ? white : rusty, p > 0.9 ? 85 : 25),
        Math.atan2(y2 - y, x2 - x) + Math.PI / 2
      );
    }
    g.restore();
    foot(454, 649, 1, true);
    foot(871, 632, -1, true);
    foot(351, 601, 1, false);
    foot(757, 623, -1, false);
    const body = new Path2D(
      backFur() + ' C938 659 849 766 735 737 Q590 ' + (807 - 125 * arch) + ' 410 731 Q278 722 318 585Z'
    );
    path(body, grad(370, 321, 550, 778, '#ffcd57', orange, '#da5c23'), INK, 13);
    g.save();
    g.clip(body);
    for (let j = 0; j < 4; j++) {
      const x = 494 + j * 89,
        y = 447 - arch * 214 + (j - 1.2) ** 2 * 21;
      path('M' + (x - 48) + ' ' + (y - 94) + ' q26 120 104 239 q-15 -110 -27 -248Z', rusty);
    }
    path('M337 574 Q510 783 802 672 L850 826 H290Z', white);
    line('M316 538 Q558 ' + (246 - 420 * arch) + ' 819 436', '#fff89e7a', 13);
    g.restore();
    const headX = 337 + 13 * sin(t * 2.63) + 53 * arch - 18 * watch - 26 * paw,
      headY = 520 - 37 * arch + 7 * breath + 6 * bristle - 35 * watch + 22 * sin(t * 7) * dance;
    group(
      headX,
      headY,
      1,
      () => {
        for (const k of [-1, 1])
          group(
            k * 119,
            -103,
            1,
            () => {
              g.scale(k, 1);
              path('M-77 23 Q22 -160 71 -169 Q112 -87 90 56Z', orange, INK, 12);
              path('M-25 14 Q19 -83 61 -118 Q75 -51 68 5Z', '#f58172', '#9c412d', 6);
              line('M32 -44 l7 -23 8 22 8 -19', '#ffce82', 7);
            },
            k * (0.05 + 0.92 * arch + 0.053 * sin(3 * t + k) + (k === 1 ? 0.28 : 0) * judge)
          );
        const h = 182 + fuzz * 20;
        path(
          'M-198 -52 Q-181 -175 -60 -166 L-34 -187 -23 -168 2 -186 12 -165 Q151 -186 189 -69 L' +
            (h + 28) +
            ' -27 ' +
            h +
            ' -14 ' +
            (h + 44) +
            ' 27 ' +
            h +
            ' 38 ' +
            (h + 21) +
            ' 79 ' +
            (h - 18) +
            ' 79 C133 212 -147 206 -184 77 L-' +
            (h + 34) +
            ' 79 -' +
            h +
            ' 44 -' +
            (h + 42) +
            ' 22 -' +
            h +
            ' -11 -' +
            (h + 18) +
            ' -25Z',
          grad(-42, -193, 55, 164, '#ffcc62', '#ff9c32', '#e96d26'),
          INK,
          13
        );
        for (let j = -1; j < 2; j++)
          group(j * 56, -150, 1, () => path('M-20 0 Q0 125 22 0Z', rusty), j * 0.28);
        path('M-148 75 Q-127 11 -15 36 Q102 1 149 77 Q48 193 -91 130Z', white);
        for (let k of [-1, 1]) {
          const x = k * 90 - 9,
            y = 3,
            blink =
              (1 - 0.48 * judge) *
              (1 - 0.96 * max(shut, p('blink'), (1 - flinch) * smooth(0.974, 0.9999, sin(t * 2.35 + 0.18))));
          group(x, y, 1, () => {
            if (blink < 0.13) {
              line('M-38 1 Q0 23 37 -3', INK, 10);
              return;
            }
            g.scale(1, (0.72 + 0.48 * arch) * blink);
            disk(0, 0, 55, 57, '#fffbea', INK, 9);
            disk(-7 - 6 * arch + gaze * 9, 4 + lookY * 6, 38, 49, '#71cdb0', INK, 5);
            disk(-12 - 6 * arch + gaze * 9, 4 + lookY * 6, 12 + 18 * arch, 43, INK);
            disk(-20 - 5 * arch, -15, 10, 13, '#fff');
            disk(-2 + gaze * 9, 11 + lookY * 6, 4, 5, '#fff');
          });
          line(
            'M' +
              (x - 28) +
              ' ' +
              (-72 + k * arch * 9) +
              ' Q' +
              x +
              ' ' +
              (-79 - 26 * arch) +
              ' ' +
              (x + 26) +
              ' ' +
              (-70 - k * arch * 9),
            INK,
            9
          );
          for (let q = 0; q < 3; q++)
            line(
              'M' +
                k * 96 +
                ' ' +
                (72 + 14 * q) +
                ' Q' +
                159 * k +
                ' ' +
                (50 + 22 * q) +
                ' ' +
                245 * k +
                ' ' +
                (39 + q * 46),
              INK,
              5
            );
          path('M' + k * 185 + ' 21 l' + k * -33 + ' 12 ' + 32 * k + ' 4Z', rusty);
        }
        path('M-33 55 Q-7 41 13 55 Q1 80 -9 79 Q-24 74 -33 55Z', '#ec7869', INK, 7);
        if (arch > 0.51) disk(-11, 108, 20, 16 + 8 * bristle, INK);
        else line('M-9 79 q-16 28 -42 10 M-9 79 q18 28 44 8', INK, 7);
      },
      -0.08 - 0.13 * arch + 0.027 * sin(t * 2.19) + 0.21 * watch - 0.12 * judge + 0.08 * dance * sin(t * 7)
    );
  }
  // Coordinates are in millimetres relative to the floor between the shoes.
  function jules(g, S) {
    const { t, p, blink, gaze, lookY } = S,
      { group, line, disk, path } = kit(g);
    const cool = p('cold'),
      jump = p('startle'),
      sneeze = p('sneeze'),
      hic = p('hiccup'),
      tears = p('tears'),
      dance = p('groove'),
      think = p('curious');
    const bob =
      5 * sin(t * 2.8) +
      cool * (72 + 8 * sin(t * 41)) +
      jump * 58 +
      sneeze * 74 -
      hic * 54 +
      15 * dance * cos(t * 7);
    const shake = 12 * cool * sin(t * 44),
      dx = shake - 30 * think + 26 * dance * sin(7 * t);
    const navy = '#143750',
      paper = '#fcfbf7',
      choco = '#3a2a22',
      glove = '#fff8e9';
    // Feet never move when he flinches. Only the knees flex.
    for (const k of [-1, 1]) {
      const root = dx + k * 83;
      line(
        'M' + root + ' ' + (-741 + bob) + ' Q' + k * (140 + 0.46 * bob) + ' -384 ' + k * 139 + ' -54',
        INK,
        43
      );
      group(139 * k, 0, 1, () => {
        g.scale(k, 1);
        path(
          'M-50 -123 H47 L52 -89 Q147 -84 141 -26 Q140 -9 117 -9 L-45 -9 Q-63 -54 -50 -123Z',
          '#804529',
          INK,
          15
        );
        line('M-48 -27 Q56 -19 134 -30', '#41283a', 17);
        line('M9 -100 L54 -90 M21 -78 L74 -69', '#f2c888', 9);
        line('M80 -69 Q109 -67 115 -56', '#bd7242', 10);
      });
    }
    group(dx, bob, 1, () => {
      // Colours and the pocket on his own right are invariant, even when he turns.
      const torso = new Path2D('M-119 -1366 Q-254 -1271 -222 -706 Q-43 -653 220 -710 Q253 -1264 117 -1366Z');
      path(torso, '#087780', INK, 23);
      g.save();
      g.clip(torso);
      path('M-249 -844 Q0 -808 252 -846 L245 -652 H-243Z', navy);
      line('M-234 -820 Q-20 -777 232 -820', '#255675', 10);
      line('M-236 -1176 Q17 -1125 236 -1176', '#fff1c8', 45);
      line('M-236 -1116 Q17 -1065 236 -1116', '#fa6235', 48);
      line('M-236 -1080 Q17 -1029 236 -1080', '#ffc755', 9);
      path('M-179 -1016 L-46 -1002 -49 -895 -117 -868 -185 -916Z', '#125463', '#053e51', 9);
      line('M-177 -993 L-53 -981', '#f7b241', 10);
      path('M-253 -1248 Q-156 -889 -193 -638 H-302Z', '#002e4440');
      g.restore();
      path(torso, null, INK, 21);
      // Solve a two-segment arm for each independent wrist target.
      const palms = [];
      for (const k of [-1, 1]) {
        const ax = k * 182,
          ay = -1183;
        let wx = k * 314,
          wy = -669 + 7 * k * sin(t * 1.9);
        for (const [amt, x, y] of [
          [cool, -163, -1066 + k * 33],
          [jump, 454, -1400 + k * 50],
          [sneeze, k === 1 ? -48 : 325, k === 1 ? -1328 : -912],
          [hic, k === 1 ? 11 : 350, k === 1 ? -931 : -722],
          [think, k === 1 ? 7 : 318, k === 1 ? -1154 : -758],
          [tears, k === -1 ? 140 : 310, k === -1 ? -1398 : -738],
          [dance, 352, -936 + 150 * k * sin(7 * t)],
        ]) {
          wx = mix(wx, k * x, amt);
          wy = mix(wy, y, amt);
        }
        const len = Math.hypot(wx - ax, wy - ay),
          vx = (wx - ax) / len,
          vy = (wy - ay) / len;
        const radius = Math.sqrt(max(0, 288 * 288 - (len * len) / 4));
        const side = 1 - 2 * smooth(0.04, 0.39, jump);
        const ex = (wx + ax) / 2 + k * vy * radius * side,
          ey = (wy + ay) / 2 - k * vx * radius * side;
        const d =
          'M' +
          ax +
          ' ' +
          ay +
          ' Q' +
          (ax + (ex - ax) * 0.65) +
          ' ' +
          (ay + (ey - ay) * 0.65) +
          ' ' +
          (ex * 0.91 + ax * 0.09) +
          ' ' +
          (ey * 0.91 + ay * 0.09) +
          ' Q' +
          ex +
          ' ' +
          ey +
          ' ' +
          (ex * 0.91 + wx * 0.09) +
          ' ' +
          (ey * 0.91 + wy * 0.09) +
          ' L' +
          wx +
          ' ' +
          wy;
        line(d, INK, 42);
        palms.push(() =>
          group(
            wx,
            wy,
            1,
            () => {
              path('M-33 -43 Q-48 -6 -51 26 C-58 98 50 103 51 26 Q76 -17 44 -22 L34 -43Z', glove, INK, 13);
              line('M-32 -32 Q0 -19 32 -32', '#b8b9b8', 11);
              line('M49 -11 Q26 -6 27 17', INK, 7);
            },
            Math.atan2(wy - ey, wx - ex) - pi / 2
          )
        );
      }
      // Front lock. Gaze and head tilt do not flip the hair or move the pocket.
      const roll =
        0.025 * sin(2 * t) +
        0.13 * think +
        0.055 * cool * sin(44 * t) -
        0.12 * jump +
        0.13 * dance * sin(t * 7) -
        0.09 * sneeze;
      group(
        0,
        -1490 - 27 * hic + 16 * sneeze,
        1,
        () => {
          disk(0, 0, 260, 258, paper, INK, 24);
          path('M-211 127 Q-47 279 194 153 Q19 323 -187 169Z', '#dcd5e54d');
          path(
            'M-250 -80 Q-225 -239 -62 -244 L-10 -283 9 -251 Q162 -276 233 -121 Q58 -180 -106 -128 L-180 -75 -192 -100Z',
            choco,
            INK,
            17
          );
          path('M-212 -140 Q-166 -221 -61 -220 Q-149 -203 -212 -140Z', '#75453b');
          for (const k of [-1, 1]) {
            const x = k * 98,
              y = 6 + 14 * sneeze;
            disk(k * 159, 89, 30, 13, '#ffc6ae');
            const sq = max(cool, sneeze),
              closed = max(blink, p('blink'), tears * 0.46);
            if (sq > 0.55)
              line('M' + (x + 36 * k) + ' ' + (y - 28) + ' l' + -67 * k + ' 34 ' + 67 * k + ' 31', INK, 18);
            else if (closed > 0.88) line('M' + (x - 44) + ' ' + y + ' q44 29 88 0', INK, 16);
            else
              group(x, y, 1, () => {
                const sy = (1 - 0.78 * closed - 0.42 * sq) * (1 + 0.16 * jump);
                g.scale(1, sy);
                disk(0, 0, 47, 52, '#fff', INK, 11);
                const px = clamp(0.5 + 0.5 * gaze - 0.15 * think) * 36 - 18,
                  py = 10 + lookY * 13 + jump * -3;
                disk(px, py, 18 - 4 * jump, 25 - 6 * jump, INK);
                disk(px - 5, py - 10, 5, 5, '#fff');
              });
            group(
              x,
              -78 - 32 * jump - 16 * k * think - 14 * hic,
              1,
              () => line('M-48 1 Q-5 -17 47 0', INK, 14),
              k * (0.1 - 0.36 * cool - 0.26 * tears - 0.2 * think)
            );
            if (tears > 0.06) {
              g.save();
              g.globalAlpha *= tears;
              const drop = 65 + ((t * 114 + 64 * (k + 1)) % 103);
              path('M' + (x + k * 32) + ' ' + drop + ' q-30 39 0 42 q30 -3 0 -42Z', '#8adef2', '#20586a', 5);
              g.restore();
            }
          }
          if (jump > 0.48 || hic > 0.54) disk(2, 113, 23 + 11 * jump, 27 + 12 * jump, INK);
          else if (cool > 0.42) line('M-49 121 Q-30 99 -4 120 T48 116', INK, 15);
          else if (sneeze > 0.46) disk(0, 116, 53, 28, INK);
          else if (think > 0.45) line('M-32 115 Q-7 105 26 117', INK, 14);
          else line('M-46 106 Q0 ' + (151 - 80 * tears) + ' 46 106', INK, 14);
        },
        roll
      );
      for (const hand of palms) hand();
    });
  }
  function draw(g, id, x, ground, scale = 1, state = {}) {
    const s = variants(id, state);
    if (![x, ground, scale].every(Number.isFinite) || scale <= 0)
      throw Error('Scale must be positive and uniform');
    g.save();
    try {
      g.translate(x, ground);
      g.scale(scale, scale);
      if (id === IDS[0]) jules(g, s);
      else {
        g.translate(-600, -900);
        tabby(g, s);
      }
    } finally {
      g.restore();
    }
  }
  function plate(id, state = {}, width) {
    const f = LAYOUT[id];
    if (!f) throw Error('Unknown cast');
    const canvas = document.createElement('canvas');
    canvas.width = width || f.width;
    canvas.height = Math.round((f.height * canvas.width) / f.width);
    const r = canvas.width / f.width;
    draw(canvas.getContext('2d'), id, f.cx * r, f.floor * r, r, state);
    return canvas;
  }
  Object.defineProperty(window, 'WIDCast', {
    value: Object.freeze({ version: SERIES, IDS, POSES, LAYOUT, draw, plate }),
    writable: false,
    configurable: false,
  });
})();
