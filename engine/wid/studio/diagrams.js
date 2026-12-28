(() => {
  const { kit, smooth, band, mix, wind, arm, anatomy, insulation } = WIDIllustration;
  const { PI, sin, cos } = Math;
  const ink = '#162439',
    gold = '#ffd564',
    cream = '#fff9da',
    coral = '#ff6a57',
    aqua = '#93f6e3';
  // The wipes are anchored to a point in the composed scene, so the image reads as one move.
  function diagram(g, s, plain, id, origin, continuing, next) {
    const { t, dt, d, r, b } = s,
      k = b.diagram;
    if (!k) return;
    const fraction = Math.min(0.39, d * 0.19);
    const a = (continuing ? 1 : smooth(0, fraction, dt)) * (next ? 1 : 1 - smooth(d - fraction, d, dt));
    if (a <= 0) return;
    const { rect, disk, line, path, group, grad, halo, callout } = kit(g);
    g.save();
    if (a < 1) {
      const x = mix(origin[0], 540, a),
        y = mix(origin[1], 960, a);
      disk(x, y, 1190 * a, 1190 * a, ink, cream, 10);
      g.beginPath();
      g.arc(x, y, 1190 * a, 0, 2 * PI);
      g.clip();
    }
    if (k === 'compare') {
      WIDCompare.draw(g, s, plain, id);
      g.restore();
      return;
    }
    const ranges = {
      arm: [0.74, 2],
      follicle: [2, 3],
      nerve: [3, 4],
      pull: [4, 5],
      wave: [5, 5.96],
      warm_air: [7, 8],
      fine_hair: [10, 10.85],
      wiring: [10.85, 11.84],
    };
    if (ranges[k]) {
      const [lo, hi] = ranges[k],
        u = mix(lo, hi, r);
      (k === 'arm' ? arm : ['warm_air', 'fine_hair'].includes(k) ? insulation : anatomy)(g, {
        t,
        u,
        id,
        plain,
      });
      g.restore();
      return;
    }
    rect(0, 0, 1080, 1920, grad(0, 0, 800, 1920, '#14243f', '#11677e', '#163348'));
    for (let i = 0; i < 25; i++)
      disk(
        520 + 516 * sin(i * 67),
        24 + 90 * i + 37 * sin(i + t),
        60,
        60,
        halo(0, 0, 1900, '#abfffe16', '#7efffc09'),
      );
    const step = smooth(0.2, 0.66, r),
      peak = band(r, 0.23, 0.44, 0.59, 0.84);
    const label = (en, ind, x, y, u, v) => {
      if (!plain) callout(id ? ind : en, x, y, u, v);
    };
    if (k === 'sound_path') {
      for (let i = 0; i < 4; i++) {
        let w = ((t * 0.61 + i / 4) % 1) * 695;
        g.save();
        g.globalAlpha = 1 - w / 850;
        line('M' + (w - 147) + ' 526 Q' + (w + 184) + ' 810 ' + (w - 125) + ' 1126', aqua, 13);
        g.restore();
      }
      path(
        'M936 1253 Q826 1304 751 1118 C686 1042 578 911 639 663 C682 489 936 460 1023 634 Q1095 887 974 939 Q909 997 941 1063Z',
        '#f9b474',
        ink,
        13,
      );
      line('M774 1033 C540 556 986 462 958 785 C956 909 779 789 766 922 Q789 947 844 962', '#c25945', 41);
      disk(821, 881, 42, 33, ink);
      for (let i = 0; i < 3; i++) {
        disk(817 + i * 69, 882 - 45 * sin(i), 10 + 21 * peak, 10 + 21 * peak, gold);
      }
      label('Sound wave', 'Gelombang bunyi', 333, 330, 356, 765);
    } else if (k === 'blink_guard') {
      const h = 222 * (1 - 0.99 * band(r, 0.33, 0.45, 0.63, 0.82));
      group(545, 809, 1, () => {
        const outline = 'M-405 0 Q-33 ' + -2 * h + ' 405 0 Q10 ' + 2 * h + ' -405 0Z';
        path(outline, cream, ink, 19);
        g.save();
        g.clip(new Path2D(outline));
        disk(0, 0, 165, 165, '#249796', ink, 14);
        disk(0, 0, 91, 91, ink);
        disk(-56, -53, 32, 32, 'white');
        g.restore();
        line('M-405 0 Q-33 ' + -2 * h + ' 405 0', ink, 20);
        line('M-310 -218 Q40 -372 334 -201', ink, 23);
      });
      group(213 + 302 * step, 381 + 255 * step + 565 * smooth(0.48, 0.7, r), 0.44 + step, () => {
        path('M0 -100 C-15 -31 -69 -2 -69 43 A69 69 0 0 0 69 43 C69 0 23 -35 0 -100Z', '#68dcff', ink, 6);
        disk(-27, 36, 14, 23, '#fff9dc');
      });
      label('Eyelid', 'Kelopak', 840, 401, 738, 809 - 0.39 * h);
    } else if (k === 'diaphragm') {
      const z = sin(r * PI * 3) ** 2 * 63 + 85 * band(r, 0.68, 0.72, 0.76, 0.82);
      line('M541 391 V603', cream, 80);
      for (const q of [-1, 1])
        group(540, 597, 1, () => {
          g.scale(q, 1);
          path(
            'M50 52 C115 -117 197 -123 279 -20 Q392 118 381 ' +
              (478 + z) +
              ' Q224 ' +
              (329 + z) +
              ' 49 ' +
              (389 + z) +
              'Z',
            grad(0, 0, 380, 400, '#ffaf87', '#df5263'),
            ink,
            9,
          );
          line('M0 0 Q137 43 225 204 M137 92 L275 59 M171 133 L168 285', cream, 29);
        });
      line('M115 1145 Q537 ' + (866 + z * 1.6) + ' 958 1145', ink, 71);
      line('M115 1145 Q537 ' + (866 + z * 1.6) + ' 958 1145', gold, 47);
      label('Diaphragm', 'Diafragma', 309, 1230, 541, 1005 + 0.8 * z);
    } else if (k === 'sneeze_path') {
      path(
        'M795 346 L544 384 L434 588 Q316 716 210 758 Q124 811 272 872 L441 887 L494 1231 H912 V373Z',
        '#f3ac73',
        ink,
        10,
      );
      path('M285 838 Q482 535 774 644 Q838 705 814 1209 H695 V862 Q629 748 386 867Z', '#a4324c', ink, 11);
      for (let i = 0; i < 11; i++) disk(310 + i * 37, 805 - 175 * sin(i * 0.19), 21, 31, coral);
      const x = mix(104, 475, step),
        y = 810 - 96 * step;
      disk(x, y, 25, 25, gold);
      disk(x, y, 66 * peak, 66 * peak, null, cream, 7);
      label('Nasal lining', 'Lapisan hidung', 585, 320, 558, 661);
    } else if (k === 'onion_cells') {
      for (let i = 0; i < 7; i++)
        for (let j = 0; j < 4; j++) {
          const x = 43 + i * 143,
            y = 642 + j * 136,
            split = i === 3;
          group(
            x + 60,
            y,
            1,
            () => {
              rect(-61, 0, 122, 119, split ? '#d35471' : '#ffe2ba', 19, '#b44775', 9);
              disk(0, 57, 19, 25, '#cb7397');
            },
            split ? 0.18 : 0,
          );
        }
      for (let i = 0; i < 14; i++) {
        let q = (t * 0.36 + i / 14) % 1;
        disk(521 + 142 * sin(4 * q + i) * q, 779 - 575 * q, 10 + q * 9, 10 + q * 9, aqua);
      }
      label('Cut cells', 'Sel terpotong', 232, 406, 545, 819);
    }
    g.restore();
  }
  function effects(g, s) {
    const { line, rect, group, disk, path } = kit(g),
      { b, t, r, dt, P } = s;
    const intensity = band(r, 0, 0.1, 0.89, 1);
    if (s.fall && s.fall.lag >= 0 && s.fall.lag < 0.23) {
      const q = s.fall.lag / 0.23;
      g.save();
      g.globalAlpha = 1 - q;
      for (let j = 0; j < 7; j++)
        group(s.fall.x, P.floor - 33, 1 + q * 0.6, () => line('M0 -80 V-130', gold, 10), -1.4 + j * 0.47);
      g.restore();
    }
    for (const k of b.effects || []) {
      g.save();
      g.globalAlpha = intensity;
      if (k === 'spoon_drop') {
        const q = smooth(0.19, 1.25, dt),
          bounce = band(dt, 1.24, 1.41, 1.44, 1.69);
        WIDStage.prop(
          g,
          'spoon',
          583 - 47 * q,
          293 + 738 * q * q - 74 * bounce,
          -0.6 + q * 0.65 + 0.25 * bounce,
          t,
          0.75,
        );
      }
      if (k === 'wind') wind(g, t, 684, 0.91, 1.24);
      if (k === 'splash' || k === 'dust' || k === 'steam')
        for (let i = 0; i < 28; i++) {
          const q = (i * 0.11 + dt * 0.67) % 1,
            a = 5 + (i % 6) * 2;
          const x = 645 - 370 * q + 47 * sin(i * 13 + q * 3),
            y =
              k === 'splash'
                ? 962 - 525 * q - 601 * q * (1 - q) + 73 * cos(i)
                : 929 - 663 * q + 81 * cos(i);
          g.save();
          g.globalAlpha *= sin(PI * q);
          disk(x, y, a, a * 1.21, k === 'splash' ? '#8de5ff' : '#fff8dfcc', k === 'splash' ? ink : null, 2);
          g.restore();
        }
      if (k === 'notes' && dt > 0.43)
        for (let i = 0; i < 5; i++) {
          const q = ((dt - 0.43) * 0.52 + i * 0.2) % 1;
          group(
            555 + 123 * q + 54 * sin(i + 6 * q),
            906 - 614 * q,
            1 - 0.28 * q,
            () => {
              line('M0 0 V-66 L40 -82 V-12', ink, 15);
              line('M0 0 V-66 L40 -82 V-12', gold, 7);
              disk(-9, 1, 15, 10, gold, ink, 5, -0.45);
              disk(31, -11, 15, 10, gold, ink, 5, -0.45);
            },
            0.22 * sin(t * 3 + i),
          );
        }
      if (k === 'toast_pop') {
        const q = smooth(0.08, 0.88, r);
        WIDStage.prop(g, 'toast', 577 - 207 * q, 960 + 75 * q - 1392 * q * (1 - q), q * 5.9, t, 0.85);
      }
      if (k === 'teardrop')
        disk(P.julesX + 76, 554 + 282 * smooth(0.18, 0.76, r), 17, 28, '#66ccef', ink, 4);
      if (k === 'sound' || k === 'hic')
        for (let j = 0; j < 3; j++)
          group(
            k === 'hic' ? 342 : 563,
            k === 'hic' ? 810 : 1027,
            1 + ((dt + j * 0.23) % 0.7),
            () => {
              line('M76 -85 Q155 0 76 85', gold, 8);
            },
            k === 'hic' ? -0.54 : -1.21,
          );
      if (k === 'chills')
        for (let j = 0; j < 7; j++)
          group(523 - 7 * j, 841 + 37 * j, 1, () => line('M-4 0 H14 L20 -15', aqua, 6), sin(t * 8) * 0.2);
      g.restore();
    }
  }
  window.WIDInsets = Object.freeze({ diagram, effects });
})();
