// Layered vector sets. The only sources of character geometry are the two WIDCast IDs.
(() => {
  const { kit, smooth, mix, band, wind } = WIDIllustration;
  const ink = '#1c2033',
    milk = '#fff2c8',
    gold = '#ffc452',
    red = '#ef5c3d',
    teal = '#187a7c';
  const { sin, cos, PI } = Math;
  function set(g, s) {
    const {
        t,
        b,
        camera: [cx, cy],
      } = s,
      { rect, line, disk, group, path, grad, halo } = kit(g);
    const kitchen = b.scene === 'kitchen_morning',
      living = b.scene === 'living_room',
      night = b.scene === 'workshop_evening';
    g.save();
    g.translate(0.08 * (cx - 540), 0.045 * (cy - 920));
    rect(
      -700,
      -500,
      2600,
      2900,
      grad(
        -40,
        100,
        1230,
        1430,
        ...(night
          ? ['#152743', '#274866', '#447780']
          : living
            ? ['#a44936', '#f39a55', '#feb66b']
            : ['#237584', '#60b2ae', '#a9ded0']),
      ),
    );
    for (let x = -520; x < 1710; x += 112)
      for (let y = -130; y < 1430; y += 112) {
        if (kitchen) rect(x, y, 109, 109, (x + y) % 224 === 22 ? '#fff9d017' : '#21637210', 6);
        else if (night)
          for (let k = 0; k < 4; k++) disk(x + (k % 2) * 56, y + (k >> 1) * 56, 3, 3, '#12284099');
        else line('M' + x + ' -300 V1420', '#7b492819', 4);
      }
    // Light from outside, distant buildings, moving clouds, kettle and curtains.
    group(551, 125, 1, () => {
      rect(-23, -20, 676, 831, '#163a4d4d', 34);
      rect(-15, -28, 662, 805, '#92533a', 30, '#37233c', 6);
      rect(0, -18, 633, 784, '#ffcb70', 24);
      rect(
        17,
        0,
        600,
        743,
        grad(
          0,
          0,
          0,
          745,
          ...(night ? ['#1c234d', '#933e64', '#ff9349'] : ['#2d9abf', '#7cd3dc', '#fff3b3']),
        ),
        13,
      );
      g.save();
      g.beginPath();
      g.rect(17, 0, 600, 743);
      g.clip();
      disk(421, 174, 202, 202, halo(421, 174, 202, '#ffffc9eb', '#fff4bd00'));
      disk(421, 174, 70, 70, night ? '#fff2ba' : '#fff5c1');
      for (let i = 0; i < 3; i++)
        group(95 + i * 203 + 28 * sin(0.3 * t + i), 219 + (i % 2) * 131, 0.73 + i * 0.19, () => {
          for (const [x, y, w, h] of [
            [0, 0, 70, 25],
            [-45, 0, 53, 20],
            [-9, -15, 37, 34],
            [42, -5, 50, 25],
          ])
            disk(x, y, w, h, '#fff4dc94');
        });
      for (let j = 0; j < 11; j++) {
        const x = 71 * j - 33,
          y = 541 - 135 * Math.abs(sin(j * 2.2));
        rect(x, y, 79, 474, night ? '#344760' : '#5ba5ac');
        rect(x - 4, y, 81, 13, night ? '#252f46' : '#499397');
        for (let a = 0; a < 6; a++)
          rect(
            x + 11 + (a % 2) * 31,
            y + 22 + Math.floor(a / 2) * 42,
            16,
            24,
            night ? '#fdc368' : '#b1d7c6',
            2,
          );
      }
      for (let i = 0; i < 16; i++)
        disk(i * 53, 690 + 35 * sin(i + t * 0.4), 54, 96, night ? '#243845' : '#318877');
      g.restore();
      rect(299, -12, 29, 766, '#ffdb8b', 5);
      rect(8, 348, 620, 25, '#ffdb8b', 4);
      rect(-37, 730, 704, 48, '#c57a3b', 10);
      rect(-38, 729, 707, 20, '#ffe290', 8);
      for (let i = 0; i < 4; i++)
        group(
          23 + i * 40,
          -40,
          1,
          () => {
            path(
              'M-9 0 H54 Q53 340 65 648 Q37 691 -7 644Z',
              grad(-6, 0, 65, 0, '#b64932', '#ee6334', '#ff9b58', '#bc4b37'),
              '#91392a',
              3,
            );
          },
          0.042 + 0.033 * sin(1.8 * t + i * 0.45),
        );
      rect(-47, -53, 767, 18, '#613d2a', 9);
      disk(-47, -44, 18, 18, gold);
    });
    if (kitchen || night) {
      for (let row = 0; row < 2; row++)
        group(-36, 323 + row * 381, 1, () => {
          rect(-388, 16, 871, 46, '#111e3330', 12);
          rect(-399, 0, 862, 35, '#834735', 9, ink, 4);
          rect(-399, -6, 858, 19, '#ecac66', 7);
          for (let i = 0; i < 5; i++)
            group(i * 97, 0, 0.93, () => {
              let h = 129 + 46 * sin(i + row),
                color = ['#f9b43b', '#fff0ab', '#da5e38', '#13898d', '#ffe8b5'][(i + row) % 5];
              rect(4, -h, 78, h - 7, '#fffcdd8c', 16, '#44414a', 4);
              rect(10, -h + 23, 66, h - 36, color, 9);
              rect(7, -h - 6, 73, 22, night ? '#274454' : '#925136', 6, ink, 3);
              rect(18, -h + 29, 8, h * 0.38, '#fff9db91', 3);
            });
        });
      rect(-651, 999, 2500, 452, '#135565');
      for (let i = -2; i < 7; i++) {
        let x = i * 278;
        rect(x, 1035, 270, 393, grad(x, 1035, x, 1420, teal, '#185265'), 8, '#123c50', 5);
        rect(x + 22, 1060, 226, 340, '#1c6570', 7, '#217f81', 5);
        rect(x + 87, 1096, 100, 20, '#e4ad52', 10, '#624835', 3);
      }
      rect(-651, 974, 2500, 71, '#724433');
      rect(-651, 965, 2500, 48, '#eab16c');
      if (night)
        for (let i = 0; i < 4; i++)
          group(
            102 + i * 113,
            826,
            1,
            () => {
              line('M0 -65 V97', '#304258', 15);
              rect(-13, 13, 26, 93, red, 8);
              rect(-34, -65, 75, 31, '#d0d9dc', 8, ink, 4);
            },
            0.2 * sin(i),
          );
    } else {
      rect(-248, 942, 1110, 503, '#9b403f', 93, ink, 8);
      for (let i = 0; i < 3; i++) rect(i * 336 - 176, 873, 322, 416, '#ee6d51', 63, '#8b3541', 8);
      rect(-224, 1208, 1085, 168, '#ff9980', 82, '#983d42', 9);
      group(
        82,
        1060,
        0.9,
        () => {
          rect(-99, -106, 198, 212, '#f9c950', 28, '#a74c2e', 6);
          disk(0, 0, 32, 32, milk);
        },
        0.24,
      );
      line('M78 266 V873', '#6e5138', 19);
      path('M4 253 H153 L209 421 H-49Z', milk, '#663e32', 9);
    }
    rect(-600, 1430, 2600, 1042, grad(0, 1430, 0, 1950, '#b66b40', '#e2a866', '#f4ca82'));
    for (let i = -7; i < 10; i++)
      line('M' + i * 182 + ' 1430 L' + (i * 346 - 510) + ' 2310', '#763d2f47', 6);
    for (let i = 0; i < 6; i++) rect(-800, 1433 + 70 * i + 20 * i * i, 2800, 5, '#7133233d');
    if (living) disk(564, 1699, 602, 232, '#abe1d7', teal, 13);
    path('M862 120 L1142 156 L405 1702 L-363 1704Z', grad(749, 180, 81, 1725, '#fff9bf47', '#fff7c100'));
    for (let i = 0; i < 16; i++)
      disk(
        536 + 434 * sin(i * 7 + 0.07 * t),
        90 + ((31 * t + 93 * i) % 1300),
        2 + (i % 4),
        2 + (i % 4),
        '#fff4b681',
      );
    g.restore();
  }
  function bench(g) {
    const { rect, disk, grad } = kit(g);
    disk(844, 1590, 390, 47, '#54232c4a');
    for (const x of [565, 1030]) {
      rect(x, 1074, 50, 525, grad(x, 0, x + 50, 0, '#603836', '#a65c38', '#74402d'), 10, ink, 7);
      rect(x + 3, 1535, 44, 18, gold, 4);
    }
    rect(578, 1415, 482, 44, '#9a4a2e', 10, ink, 5);
    rect(508, 1090, 630, 59, '#a75136', 7, ink, 6);
    rect(488, 1052, 690, 76, grad(0, 1055, 0, 1130, '#3bbcaa', teal, '#125265'), 17, ink, 8);
    rect(492, 1067, 678, 8, '#ffe579', 4);
  }
  function prop(g, name, x, y, angle, t, scale = 1) {
    const { rect, path, line, disk, grad, group } = kit(g);
    group(
      x,
      y,
      scale,
      () => {
        const metal = grad(-70, 0, 70, 0, '#566d83', '#d5edee', '#7b99ac', '#f6fffa', '#6b92a3');
        switch (name) {
          case 'pan':
            rect(48, -68, 101, 21, '#35243a', 10, ink, 6);
            rect(93, -65, 41, 6, '#806152', 3);
            path('M-88 -75 H80 Q75 -2 45 -2 H-48 Q-80 -2 -88 -75Z', metal, ink, 7);
            disk(-4, -75, 85, 17, '#33415a', ink, 7);
            line('M-73 -72 Q-11 -89 61 -73', '#a3bacc', 4);
            rect(-56, -24, 104, 8, red, 3);
            break;
          case 'spoon':
            group(
              0,
              -35,
              1,
              () => {
                rect(-64, -8, 163, 16, metal, 9, ink, 5);
                disk(-69, 0, 43, 26, metal, ink, 6);
                disk(-69, 1, 27, 16, '#506986');
              },
              -0.26,
            );
            break;
          case 'glass':
            path('M-49 -143 H49 L35 -3 H-35Z', '#97ecf6d6', ink, 6);
            path('M-39 -98 Q0 -115 39 -98 L30 -11 H-30Z', '#29a5dc');
            disk(0, -142, 49, 9, '#d0fafc', ink, 4);
            line('M-30 -116 L-22 -38', '#edffff', 7);
            break;
          case 'toast':
            path('M-49 -6 V-69 Q-80 -108 -47 -126 Q0 -145 47 -126 Q80 -105 49 -69 V-6Z', '#cf692f', ink, 6);
            rect(-38, -111, 76, 91, '#ffdb82', 13);
            for (let i = 0; i < 6; i++) disk(sin(i * 4) * 27, -38 - i * 11, 4, 4, '#ed9951');
            break;
          case 'onion':
            path(
              'M-8 -135 Q3 -102 41 -89 C95 -51 46 11 -2 -3 C-77 -1 -81 -71 -39 -89 Q-10 -107 -8 -135Z',
              grad(-66, 0, 56, 0, '#963959', '#ec979f', '#bf4269'),
              ink,
              6,
            );
            for (const k of [-1, 1]) line('M-6 -104 Q' + k * 55 + ' -53 -3 -11', '#ffe7ac', 4);
            break;
          case 'radio':
            rect(-88, -109, 175, 106, red, 14, ink, 7);
            rect(-69, -123, 38, 15, gold, 5, ink, 4);
            line('M26 -110 L64 -207', ink, 7);
            disk(64, -207, 8, 8, gold, ink, 4);
            disk(-32, -56, 37, 37, '#24364a', milk, 4);
            for (let k = -2; k <= 2; k++) line('M-55 ' + (-55 + k * 9) + ' h46', '#647888', 5);
            rect(19, -84, 51, 16, milk, 4);
            disk(44, -36, 15, 15, gold, ink, 4);
            break;
          case 'toaster':
            rect(-98, -112, 196, 109, teal, 22, ink, 8);
            rect(-77, -118, 143, 16, ink, 6);
            rect(-90, -35, 181, 20, metal, 7);
            rect(64, -93, 10, 52, ink, 6);
            rect(52, -65, 43, 13, red, 7, ink, 3);
            break;
          case 'towel':
            rect(-76, -52, 139, 56, '#f6f7d8', 8, ink, 6);
            rect(-36, -51, 19, 54, '#499faa');
            rect(-10, -51, 6, 54, '#499faa');
            break;
          case 'flour':
            path('M-62 0 L-52 -146 L-63 -176 H62 L51 -146 L64 0Z', milk, ink, 6);
            rect(-61, -129, 119, 17, red, 3);
            disk(0, -69, 33, 33, gold);
            line('M0 -94 V-46 M0 -71 l16 -16 M0 -54 l-16 -16', '#97602c', 6);
            break;
        }
      },
      angle,
    );
  }
  window.WIDStage = Object.freeze({ set, bench, prop });
})();
(() => {
  const { kit, smooth } = WIDIllustration;
  const O = 'OREN_01',
    J = 'JULES_01';
  // Backdrop only. Keep the model sheet, diagrams, text and shot timing untouched.
  let paper;
  function lightSet(g, scene, profile) {
    const [shade, warmth, strength] = profile[scene];
    g.save();
    const field = g.createLinearGradient(40, 380, 1210, 1010);
    field.addColorStop(0, warmth);
    field.addColorStop(0.65, shade);
    field.addColorStop(1, shade);
    g.globalAlpha = strength;
    g.fillStyle = field;
    g.fillRect(-900, -750, 3200, 3550);
    if (!paper) {
      paper = document.createElement('canvas');
      paper.width = paper.height = 128;
      const ctx = paper.getContext('2d');
      const pixel = ctx.createImageData(128, 128);
      let seed = 310;
      for (let i = 0; i < pixel.data.length; i += 4) {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        pixel.data[i] = pixel.data[i + 1] = pixel.data[i + 2] = seed >>> 24;
        pixel.data[i + 3] = 255;
      }
      ctx.putImageData(pixel, 0, 0);
    }
    g.globalAlpha = profile.grain;
    g.fillStyle = g.createPattern(paper, 'repeat');
    g.fillRect(-900, -750, 3200, 3550);
    g.restore();
  }
  function contact(g, x, y, width, height, distance = 0) {
    const lift = Math.max(0, Math.min(distance / 260, 1));
    g.save();
    g.translate(x + width * 0.25 * lift, y);
    g.scale(width * (1 + 0.4 * lift), height * (1 + lift));
    g.globalAlpha = 1 - 0.86 * lift;
    const penumbra = g.createRadialGradient(0, 0, 0, 0, 0, 1);
    penumbra.addColorStop(0, '#221827a8');
    penumbra.addColorStop(0.47, '#261e324a');
    penumbra.addColorStop(1, '#2a233200');
    g.fillStyle = penumbra;
    g.fillRect(-1, -1, 2, 2);
    g.restore();
  }
  function draw(g, data, c, frame, lang, plain = false) {
    const s = WIDMotion.sample(data, c, frame),
      {
        P,
        t,
        b,
        actors,
        fall,
        camera: [x, y, z],
        index: i,
      } = s;
    const { rect, disk, grad, group, type } = kit(g);
    g.save();
    g.fillStyle = '#133851';
    g.fillRect(0, 0, 1080, 1920);
    g.translate(540, 960);
    g.scale(z, z);
    g.translate(-x, -y);
    WIDStage.set(g, s);
    lightSet(g, b.scene, c.visual.flat);
    WIDStage.bench(g);
    contact(g, P.julesX + 31, P.floor, 267, 42);
    contact(g, P.julesX - 78, P.floor, 100, 18);
    contact(g, P.julesX + 78, P.floor, 100, 18);
    contact(g, P.catX + 12, P.counter, 213, 28);
    const cs = (P.scale * 1000) / WIDCast.LAYOUT[O].unitsPerMetre;
    WIDCast.draw(g, J, P.julesX, P.floor, P.scale, actors[J]);
    WIDCast.draw(g, O, P.catX, P.counter, cs, actors[O]);
    const drawItem = (k, x, y, ang = 0, size = 1) => {
      contact(g, x, y + 1, 109 * size, 16 * size);
      WIDStage.prop(g, k, x, y, ang, t, size);
    };
    const taps = b.actors[O]?.action === 'tap_radio';
    let counterCount = fall || taps ? 1 : 0;
    for (const [p, pos] of Object.entries(b.items)) {
      if (p === fall?.name) continue;
      if (pos === 'floor') {
        const pos = WIDMotion.resting(P, p, b.slots[p]);
        drawItem(p, pos.x, pos.y);
      } else if (taps && p === 'radio') drawItem(p, 611, P.counter, 0, 0.68);
      else {
        let slot = counterCount++;
        if (!slot && p === 'radio') drawItem(p, 611, P.counter, 0, 0.68);
        else drawItem(p, [571, 811, 993][slot], P.counter, 0, slot ? 0.65 : 0.82);
      }
    }
    if (fall) {
      if (s.dt < b.drop.release) contact(g, fall.x, P.counter, 93, 12);
      const landing = P.floor + P.landingOffset;
      contact(g, fall.x, landing, 117, 17, landing - fall.y);
      WIDStage.prop(g, fall.name, fall.x, fall.y, fall.angle, t);
    }
    WIDInsets.effects(g, s);
    g.restore();
    g.save();
    const edge = g.createRadialGradient(510, 865, 438, 510, 865, 1210);
    edge.addColorStop(0, '#10243900');
    edge.addColorStop(1, '#102439');
    g.globalAlpha = c.visual.flat.edge;
    g.fillStyle = edge;
    g.fillRect(0, 0, 1080, 1920);
    g.restore();
    const origin = [540 + (435 - x) * z, 960 + (871 - y) * z];
    const continuous = (other) =>
      other?.diagram &&
      ['follicle', 'nerve', 'pull', 'wave'].includes(other.diagram) &&
      ['follicle', 'nerve', 'pull', 'wave'].includes(b.diagram);
    WIDInsets.diagram(
      g,
      s,
      plain,
      lang === 'id',
      origin,
      continuous(data.beats[i - 1]),
      continuous(data.beats[i + 1]),
    );
    if (!plain) {
      const alpha = 1 - (data.beats[0].drop ? smooth(0.61, 0.91, t) : smooth(1.94, 2.39, t));
      if (alpha > 0) {
        g.save();
        g.globalAlpha = alpha;
        rect(0, 0, 1080, 341, grad(0, 0, 0, 350, '#14172895', '#14172800'));
        type(data.doc.topic[lang].toUpperCase(), 519, 192, 100, '#ffdc58', 19, 874, 900);
        g.restore();
      }
      const cue = data.cues[lang].find((a) => frame >= a.start && frame < a.end);
      if (cue) {
        group(514, c.format.subtitleY, 1 + 0.035 * (1 - smooth(0, 3, frame - cue.start)), () => {
          g.shadowColor = '#13233496';
          g.shadowBlur = 10;
          g.shadowOffsetY = 7;
          type(cue.text, 0, 0, 78, '#fffdf2', 17, c.format.safeWidth, 850);
        });
      }
    }
    return s;
  }
  window.WIDRender = Object.freeze({ draw });
})();
