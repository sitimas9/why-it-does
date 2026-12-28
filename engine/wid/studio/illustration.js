// Reusable cutaways and paths from the original pilot. u drives the motion.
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
    function type(msg, x, y, px, color, outline = 0, cap = 900, weight = 850) {
      g.save();
      g.textBaseline = 'middle';
      g.textAlign = 'center';
      g.font = weight + ' ' + px + 'px M29,Arial,sans-serif';
      const s = min(1, cap / max(1, g.measureText(msg).width));
      g.translate(x, y);
      g.scale(s, s);
      if (outline) {
        g.strokeStyle = '#151627';
        g.lineWidth = outline;
        g.strokeText(msg, 0, 2);
      }
      g.fillStyle = color;
      g.fillText(msg, 0, 0);
      g.restore();
    }
    function callout(txt, x, y, tx, ty, c = gold) {
      g.save();
      g.font = '800 37px M29,Arial,sans-serif';
      const w = min(510, g.measureText(txt).width + 50);
      x = min(974 - w / 2, max(54 + w / 2, x));
      const d =
        'M' +
        x +
        ' ' +
        y +
        ' L' +
        (x + 0.33 * (tx - x)) +
        ' ' +
        (y + 0.58 * (ty - y)) +
        ' L' +
        tx +
        ' ' +
        ty;
      line(d, '#182234', 10);
      line(d, c, 5);
      disk(tx, ty, 13, 13, c, INK, 5);
      rect(x - w / 2, y - 34, w, 68, '#142337', 19, c, 3);
      type(txt, x, y, 37, c, 0, w - 38, 800);
      g.restore();
    }
    g.lineCap = 'round';
    g.lineJoin = 'round';
    return { paint, path, disk, rect, line, grad, halo, group, type, callout };
  }
  // Streamlines carry the cold draft. The air stays above raised dense fur.
  function wind(g, t, y = 655, amount = 0.9, h = 1, from = 0) {
    if (amount < 0.001) return;
    const { line, path, group } = kit(g);
    g.save();
    g.globalAlpha *= amount;
    for (let j = 0; j < 6; j++) {
      const x = frac(0.84 + from + t * (0.8 + 0.04 * j) + j * 0.413) * 2070 - 540;
      group(
        x,
        y + (j - 2.5) * 68 * h + sin(t * 5 + j) * 14,
        1,
        () => {
          const d = 'M-460 6 Q-345 -25 -193 0 T22 0 C95 -18 43 -75 10 -42 Q-5 -25 16 -22';
          line(d, '#00689560', 13);
          line(d, j % 2 ? '#d8fbff' : '#85edff', 6);
          path('M-252 -38 Q-154 -48 -88 -26 Q-180 -31 -252 -38', '#f5ffffb8');
          if (!(j % 2))
            for (let l = 0; l < 3; l++)
              group(
                -119,
                -9,
                0.82,
                () => line('M-19 0 H19 M-14 -6 L-8 0 -14 6 M14 -6 L8 0 14 6', '#ebffff', 3.5),
                (l * pi) / 3 + t * 0.6,
              );
        },
        -0.08 + 0.075 * sin(j),
      );
    }
    g.restore();
  }
  // Camera push from the forearm to an individual raised hair. The skin is a
  // rounded cylinder; highlights, root shadows and shafts share each follicle.
  function arm(g, S) {
    const { rect, disk, line, path, grad, halo, group } = kit(g),
      { u, t } = S;
    const zoom = smooth(1.18, 2.12, u);
    rect(0, 0, 1080, 1920, grad(0, 0, 1080, 1800, '#152853', '#227994', '#74cbd4', '#1e637e'));
    for (let i = 0; i < 27; i++) {
      let x = rand(i) * 1400 - 180 + 28 * sin(i + t),
        y = rand(i + 32) * 1900,
        r = 30 + rand(i + 87) * 190;
      disk(x, y, r, r, halo(x, y, r, '#faffff40', '#e7f8ff00'));
    }
    wind(g, t, 370, 0.88 * (1 - zoom), 1.3);
    group(
      540,
      865 + zoom * 50,
      1 + zoom * 2.06,
      () => {
        rect(
          -1300,
          -333,
          2600,
          800,
          grad(0, -333, 0, 467, '#ffd7a1', '#ffb083', '#e68466', '#a04349', '#672b40'),
          245,
          INK,
          11,
        );
        rect(-960, -333, 1920, 84, grad(0, -333, 0, -250, '#ffe9bb9a', '#ffd19200'));
        for (let i = 0; i < 560; i++)
          disk(rand(i) * 2000 - 1000, rand(i + 314) * 760 - 310, 1 + rand(i + 340) * 3, 2, '#87374929');
        for (let j = -3; j <= 4; j++)
          for (let i = -6; i <= 6; i++) {
            const n = 97 * j + i,
              a = rand(n * 0.96);
            const x = i * 145 + (j % 2) * 62 + (i || j ? rand(n + 9) * 38 - 19 : 0),
              y = j * 93 + (i || j ? rand(n + 12) * 20 - 10 : 0);
            const w = smooth(0.27, 0.66, u - 0.00051 * x - 0.00032 * y - 0.12 * a);
            const k = (0.81 + 0.29 * a) * (j === -3 ? 0.78 : 1);
            group(x, y, k, () => {
              disk(7, 6, 40, 17, halo(7, 8, 40, '#8c30336a', '#943a3300'));
              if (w > 0) {
                disk(
                  1,
                  -w * 5,
                  9 + 21 * w,
                  3 + w * 18,
                  grad(0, -26, 9, 17, '#ffedc9', '#ffc393', '#df7654', '#ac454657'),
                );
                line('M-21 -8 Q-15 -22 4 -19', '#fff0c0a5', 3 * w + 0.5);
              }
              const base = -13 * w,
                len = 75 + 44 * a,
                angle = 1.18 - 0.99 * w + 0.1 * a;
              const dx = len * sin(angle),
                dy = -len * cos(angle);
              disk(0, base, 7, 3.5, '#883f37');
              path(
                'M-3 ' +
                  base +
                  ' Q' +
                  (dx * 0.45 - 3) +
                  ' ' +
                  (base + dy * 0.39) +
                  ' ' +
                  dx +
                  ' ' +
                  (base + dy) +
                  ' Q' +
                  (dx * 0.5 + 5) +
                  ' ' +
                  (base + dy * 0.6) +
                  ' 3 ' +
                  base +
                  ' Z',
                '#462336',
              );
            });
          }
        if (!S.plain && u > 1.15) {
          g.save();
          g.globalAlpha *= band(u, 1.15, 1.39, 1.84, 2.08);
          g.setLineDash([10, 9]);
          g.lineDashOffset = -t * 22;
          disk(0, -30, 55, 69, null, '#fff5bb', 4);
          g.restore();
        }
      },
      -0.29 + 0.29 * zoom,
    );
  }
  // The follicle pivots about the pore. Length of the red muscle decreases as
  // its lower insertion moves toward the dermal anchor. It does not encircle the shaft.
  function follicle(k, x = 500) {
    const angle = 0.585 - 0.5 * k,
      y = 748 - 53 * k,
      sx = sin(angle),
      cy = cos(angle);
    const at = (a, b) => [x + cy * a - sx * b, y + sx * a + cy * b];
    const p = at(43, 278),
      q = [x + 338, 818];
    const m = [mix(p[0], q[0], 0.55), mix(p[1], q[1], 0.55)];
    return { x, y, angle, at, p, q, m, len: Math.hypot(q[0] - p[0], q[1] - p[1]), k };
  }
  function anatomy(g, S) {
    const { rect, disk, line, path, grad, halo, group, callout } = kit(g),
      { u, t, id, plain } = S;
    const replay = u > 10,
      v = replay ? mix(2.8, 4.91, smooth(10.85, 11.82, u)) : u;
    const wide = smooth(5, 5.61, v),
      inNerve = band(v, 2.74, 3.41, 3.72, 4.43);
    const scale = 1 + 0.26 * inNerve - 0.54 * wide + 0.06 * sin((v - 2) * 1.44);
    const targetX = mix(515, 631, inNerve) + 99 * wide,
      targetY = 890 + 70 * inNerve;
    const F = [-2, -1, 0, 1, 2].map((j) =>
      follicle(
        smooth(j ? 5.02 + 0.105 * (j + 2) : 4.01, j ? 5.28 + 0.105 * (j + 2) : 4.44, v),
        500 + j * 856,
      ),
    );
    const hero = F[2],
      signal = smooth(3.11, 3.98, v);
    rect(0, 0, 1080, 1920, grad(0, 0, 1020, 1030, '#12375a', '#0a8295', '#7bd8d1'));
    group(540, 884, scale, () => {
      g.translate(-targetX, -targetY);
      for (let i = 0; i < 46; i++) {
        const x = rand(i + 6) * 2800 - 820 + 12 * sin(t * 0.86 + i),
          y = rand(199 + i) * 1700 - 960;
        disk(x, y, rand(i + 46) * 75 + 12, rand(i + 46) * 75 + 12, '#b9ffef24');
      }
      const bound = (off, amp = 1, wiggle = 0) => {
        let p = new Path2D();
        p.moveTo(-1700, 748 + off);
        for (let x = -1700; x <= 2750; x += 12) {
          let y = 748 + off + wiggle * (sin(x * 0.053) + 0.34 * sin(x * 0.11));
          for (const f of F) y -= amp * f.k * 53 * Math.exp(-(((x - f.x) / 84) ** 2));
          p.lineTo(x, y);
        }
        p.lineTo(2750, 3350);
        p.lineTo(-1700, 3350);
        p.closePath();
        return p;
      };
      path(bound(0), grad(0, 735, 0, 1800, '#ffd39d', '#fba378', '#ff826e', '#c3485a'), INK, 8);
      path(bound(28, 0.94, 3), '#d96251');
      path(bound(64, 0.89, 7), grad(0, 792, 0, 1410, '#ffae82', '#ef7b72', '#cc495f'));
      for (let i = 0; i < 350; i++) {
        const x = rand(i) * 2700 - 800,
          y = 857 + rand(i + 80) * 551;
        disk(
          x,
          y,
          7 + rand(i + 40) * 14,
          3 + rand(i) * 5,
          i % 2 ? '#ffdeab54' : '#9e284538',
          null,
          0,
          rand(i + 9) * pi,
        );
      }
      for (let r = 0; r < 22; r++)
        for (let j = -12; j < 24; j++) {
          if (1400 + r * 90 > targetY + 1120 / scale || Math.abs(j * 110 - targetX) > 760 / scale) continue;
          const x = j * 110 + 56 * (r % 2),
            y = 1400 + r * 90 + rand(30 * r + j) * 50;
          disk(x, y, 67, 72, halo(x - 25, y - 34, 100, '#ffe893', '#ffb744', '#df6554'), '#bf4b51', 5);
        }
      for (let l = 0; l < 4; l++) {
        for (let j = -2; j < 3; j++) {
          group(
            500 + j * 856,
            1250 + l * 38,
            1,
            () => {
              let d = 'M-442 0 C-202 -125 -108 127 52 23 S303 -54 440 0';
              line(d, l % 2 ? '#5d4261' : '#a7374d', 28 - l * 3);
              line(d, l % 2 ? '#6088ad' : '#f86453', 16 - l * 2);
            },
            l * 0.011,
          );
        }
      }
      for (const f of F) {
        if (Math.abs(f.x - 540) > 1850 || (wide < 0.02 && f.x !== 500)) continue;
        const { p, q, m, k } = f;
        // Follicle sheath and embedded bulb.
        group(
          f.x,
          f.y,
          1,
          () => {
            path(
              'M-43 6 Q-49 65 -54 284 C-55 343 -100 441 0 454 C100 441 53 341 54 284 Q49 65 43 6 Z',
              grad(-71, 0, 66, 0, '#9e3545', '#ffd1a8', '#f49077', '#bb4950'),
              '#8f3446',
              7,
            );
            path('M-23 0 L-36 327 Q-71 425 0 428 Q68 425 36 327 L23 0 Z', '#ffc6a2', '#ffe0b5', 5);
            path(
              'M-17 366 C-65 445 65 445 17 366 C13 180 24 -184 37 -424 C-20 -206 -18 38 -17 366Z',
              grad(-30, 0, 31, 0, '#23162a', '#593341', '#211728'),
              INK,
              4,
            );
            line('M-5 327 Q-6 -63 26 -330', '#87513f', 4);
            disk(0, 416, 18, 14, '#ff9975');
            for (let j = 0; j < 5; j++)
              disk(-70 + cos(j * 1.25) * 17, 137 + sin(j * 1.25) * 29, 22, 24, '#fdc260', '#ce6653', 3);
          },
          f.angle,
        );
        const cable =
          'M' +
          (f.x - 500) +
          ' 1225 Q' +
          (f.x - 84) +
          ' 1107 ' +
          (f.x + 153) +
          ' 1172 Q' +
          (f.x + 324) +
          ' 1189 ' +
          m[0] +
          ' ' +
          m[1];
        line(cable, '#6e3734', 27);
        line(cable, '#ffba22', 18);
        line(cable, '#ffed86', 6);
        for (let b = 0; b < 3; b++) {
          let arm =
            'M' +
            (f.x + 226) +
            ' 1143 q' +
            (93 + b * 26) +
            ' ' +
            (-29 - b * 14) +
            ' ' +
            (135 + b * 57) +
            ' ' +
            (-9 - 54 * b);
          line(arm, '#934b35', 13);
          line(arm, '#ffd847', 7);
        }
        // Draw the spindle along the two moving insertion sites, using its real length.
        group(
          p[0],
          p[1],
          1,
          () => {
            const w = f.len,
              h = 38 + 21 * k;
            // Bind each end into its insertion so the contraction reads even at phone size.
            disk(0, 0, 17, 11, '#ffc2a3', '#863344', 4);
            disk(w, 0, 18, 9, '#ffe8b5', '#973645', 4, -0.4);
            const s = sin(v * pi * 9) * 0.02 * inNerve;
            const body =
              'M0 0 Q' + w * 0.42 + ' ' + -h * 1.9 + ' ' + w + ' 0 Q' + w * 0.47 + ' ' + h * 1.9 + ' 0 0Z';
            path(body, grad(0, -h, 0, h, '#ff9c88', '#f12e44', '#9c1636'), '#782546', 6);
            for (let b = -2; b <= 2; b++)
              line('M14 0 Q' + w * 0.5 + ' ' + b * h * (0.61 + s) + ' ' + (w - 12) + ' 0', '#ffd0a98a', 3);
            if (v > 3.9 && v < 4.67 && !plain) {
              g.save();
              g.globalAlpha *= band(v, 3.91, 4.04, 4.43, 4.66);
              for (const d of [-1, 1])
                group(
                  w * (0.5 - d * (0.29 - 0.11 * k)),
                  -h - 31,
                  1,
                  () => {
                    path('M-39 -6 H2 V-18 L31 0 2 18 V6 H-39Z', cream, INK, 4);
                  },
                  d === 1 ? 0 : pi,
                );
              g.restore();
            }
          },
          Math.atan2(q[1] - p[1], q[0] - p[0]),
        );
        if ((v >= 3 && v < 4.37) || (v > 5 && f.k > 0)) {
          g.save();
          g.lineWidth = 7;
          g.lineCap = 'round';
          let pulse = new Path2D(cable);
          let L = 0;
          for (const [x0, y0, x1, y1, x2, y2] of [
            [f.x - 500, 1225, f.x - 84, 1107, f.x + 153, 1172],
            [f.x + 153, 1172, f.x + 324, 1189, ...m],
          ]) {
            for (let a = 0.025; a < 1; a += 0.05)
              L +=
                0.1 * Math.hypot((1 - a) * (x1 - x0) + a * (x2 - x1), (1 - a) * (y1 - y0) + a * (y2 - y1));
          }
          g.setLineDash([80, 4000]);
          g.lineDashOffset = -L * signal + 80;
          g.shadowColor = '#fff893';
          g.shadowBlur = 26;
          g.strokeStyle = 'white';
          g.stroke(pulse);
          g.restore();
          let strength = v < 5 ? band(v, 3.78, 3.96, 4.1, 4.36) : 0.9 * (1 - k);
          if (strength > 0)
            disk(
              m[0],
              m[1],
              115,
              115,
              halo(m[0], m[1], 115, 'rgba(255,255,184,' + strength + ')', '#fff05000'),
            );
        }
      }
    });
    if (plain) return;
    const toScreen = ([x, y]) => [540 + scale * (x - targetX), 884 + scale * (y - targetY)];
    if (v < 2.64)
      callout(id ? 'Folikel rambut' : 'Hair follicle', 256, 484, ...toScreen(hero.at(-46, 199)), cream);
    else if (v < 3.15 || (v > 3.94 && v < 4.61 && !replay))
      callout(id ? 'Otot kecil' : 'Tiny muscle', 775, 552, ...toScreen(hero.m));
    else if (v <= 3.94 || replay)
      callout(
        id ? 'Sinyal saraf' : 'Nerve signal',
        264,
        510,
        ...toScreen(replay ? [662, 1166] : [624, 1163]),
      );
    else if (v <= 5.1)
      callout(id ? 'Kulit terangkat' : 'Raised skin', 773, 470, ...toScreen([545, hero.y + 7]), cream);
  }
  // Fur and skin occupy the same coordinates in both comparisons.
  function insulation(g, S) {
    const { u, t, plain, id } = S,
      { path, line, rect, disk, grad, halo, callout, group } = kit(g);
    const comparison = u > 9,
      cat = comparison ? 1 - smooth(10.06, 10.5, u) : 1;
    const raised = comparison ? 1 : smooth(7.03, 7.41, u);
    const depth = (70 + 418 * raised) * cat + 14,
      top = 1100 - depth;
    rect(0, 0, 1080, 1920, grad(0, 0, 865, 1240, '#162e57', '#0879a0', '#a3e6e0'));
    wind(g, t * 0.7, mix(725, 366, cat * raised), 0.89, 1.85);
    rect(0, 1081, 1080, 900, grad(0, 1081, 0, 1790, '#ffdc9d', '#eb8060', '#a33855'));
    for (let j = 0; j < 2; j++) {
      const d = new Path2D();
      d.moveTo(-20, 1950);
      for (let x = -20; x < 1121; x += 15)
        d.lineTo(x, 1130 + 65 * j + sin(x * 0.024) * 10 + cos(x * 0.09) * 6);
      d.lineTo(1130, 1950);
      d.closePath();
      path(d, j ? '#dc695b' : '#b84f46');
    }
    for (let i = 0; i < 120; i++) {
      let x = rand(i) * 1140,
        y = 1250 + rand(i + 30) * 677;
      disk(x, y, rand(i + 21) * 48 + 10, rand(i + 66) * 29 + 10, '#ffa56b60', '#9b3f501f', 5, 0.5);
    }
    // Upright guard hairs behind the lighter, finer undercoat.
    for (let j = 0; j < 3; j++) {
      if (cat < 0.001) break;
      g.save();
      g.globalAlpha *= cat;
      if (j === 1) {
        rect(
          0,
          top - 158,
          1080,
          1258 - top,
          grad(0, top - 98, 0, 1100, '#ffce3800', '#ffaa25a6', '#ffba3ae8'),
        );
        for (let i = 0; i < 43; i++) {
          const x = rand(i) * 1100 + sin(i * 45 + t * 1.5) * 19,
            y = 1070 - (0.08 + rand(i + 8) * 0.87) * depth + sin(t * 1.73 + 58 * i) * 8;
          disk(x, y, 6 + rand(i) * 11, 6 + rand(i) * 11, '#fff4a4bc', '#fff5c5', 2);
        }
      }
      for (let i = -9; i < 22; i++) {
        const x = i * 77 + 24 * j + rand(i * 3 + j) * 42;
        const l = (336 + rand(17 * i + j) * 325) * (1 - j * 0.14),
          a = (1 - raised) * 1.19 + 0.19 + rand(i * 12 + j) * 0.25 + 0.023 * sin(t * 4 + i);
        group(
          x,
          1085 - 12 * (2 - j),
          1,
          () => {
            const bend = (rand(7 * i + 49 * j) - 0.5) * 80,
              b = j === 2 ? 10 : 16;
            const d =
              'M-' +
              b +
              ' 17 C-' +
              3 * b +
              ' ' +
              -l * 0.36 +
              ' ' +
              bend +
              ' ' +
              -l * 0.87 +
              ' ' +
              (bend + 43) +
              ' ' +
              -l +
              ' Q' +
              bend / 2 +
              ' ' +
              -l * 0.66 +
              ' ' +
              b +
              ' 17Z';
            path(
              d,
              grad(
                0,
                -l,
                0,
                0,
                j === 2 ? '#fff7bd' : '#ffdc84',
                j === 1 ? '#ffb14c' : '#f97d28',
                j === 2 ? '#ba5122' : '#9a3927',
              ),
              '#682c2be0',
              4,
            );
            line(
              'M-7 -10 Q' + (bend * 0.28 - 16) + ' ' + -l * 0.64 + ' ' + (bend + 25) + ' ' + -l * 0.9,
              '#fff7c192',
              3,
            );
          },
          a,
        );
      }
      g.restore();
    }
    if (cat < 1) {
      g.save();
      g.globalAlpha *= 1 - cat;
      for (let i = -1; i < 7; i++) {
        const x = i * 233 + 50;
        disk(x, 1085, 51, 26, grad(0, 1059, 0, 1100, '#ffe1ad', '#f89b73'));
        group(
          x,
          1063,
          1,
          () => {
            path('M-17 0 L-22 155 Q-20 229 7 226 Q27 220 16 160 L14 0Z', '#fab58b', '#9d4247', 6);
            path('M-9 184 Q-5 -170 44 -302 Q2 -90 8 184Z', '#432335', INK, 2);
          },
          0.03 + 0.04 * sin(t * 4 + i),
        );
      }
      wind(g, t * 0.94, 928, (1 - cat) * 0.76, 1.1);
      g.restore();
    }
    if (!plain && !comparison && u > 7.25) callout(id ? 'Udara hangat' : 'Warm air', 425, 418, 475, 885);
    if (!plain && comparison && u > 10.44)
      callout(id ? 'Bulu halus' : 'Fine hair', 418, 605, 547, 922, cream);
  }

  window.WIDIllustration = Object.freeze({ kit, wind, arm, anatomy, insulation, smooth, band, mix });
})();
